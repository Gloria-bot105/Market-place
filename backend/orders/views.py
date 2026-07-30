import stripe
from django.conf import settings
from django.db import transaction
from rest_framework import permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView

from catalog.models import Product

from .models import Order, OrderItem
from .serializers import CheckoutSerializer, OrderSerializer

stripe.api_key = settings.STRIPE_SECRET_KEY


class MyOrdersView(APIView):
    """GET /api/orders/mine/ — commandes de l'acheteur connecté."""

    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        orders = Order.objects.filter(buyer=request.user)
        return Response(OrderSerializer(orders, many=True).data)


class CheckoutView(APIView):
    """
    POST /api/orders/checkout/
    body: {"items": [{"product_id": 1, "quantity": 2}, ...]}

    Crée la Order (status=pending) + une Stripe Checkout Session, renvoie l'URL
    de paiement vers laquelle le front doit rediriger l'utilisateur.
    """

    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        serializer = CheckoutSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        items_data = serializer.validated_data["items"]

        line_items = []
        total = 0

        with transaction.atomic():
            order = Order.objects.create(buyer=request.user, total_amount=0)

            for item in items_data:
                product = Product.objects.select_for_update().get(id=item["product_id"])
                if product.stock < item["quantity"]:
                    return Response(
                        {"detail": f"Stock insuffisant pour {product.title}"},
                        status=status.HTTP_400_BAD_REQUEST,
                    )
                OrderItem.objects.create(
                    order=order,
                    product=product,
                    quantity=item["quantity"],
                    unit_price=product.price,
                )
                total += product.price * item["quantity"]
                line_items.append(
                    {
                        "price_data": {
                            "currency": "eur",
                            "product_data": {"name": product.title},
                            "unit_amount": int(product.price * 100),
                        },
                        "quantity": item["quantity"],
                    }
                )

            order.total_amount = total
            order.save()

        checkout_session = stripe.checkout.Session.create(
            mode="payment",
            line_items=line_items,
            success_url=f"{settings.FRONTEND_URL}/cart/success?order_id={order.id}",
            cancel_url=f"{settings.FRONTEND_URL}/cart",
            metadata={"order_id": str(order.id)},
        )

        order.stripe_session_id = checkout_session.id
        order.save()

        return Response({"checkout_url": checkout_session.url, "order_id": order.id})


class StripeWebhookView(APIView):
    """POST /api/stripe/webhook/ — confirme le paiement et décrémente le stock."""

    permission_classes = [permissions.AllowAny]

    def post(self, request):
        payload = request.body
        sig_header = request.META.get("HTTP_STRIPE_SIGNATURE")

        try:
            event = stripe.Webhook.construct_event(
                payload, sig_header, settings.STRIPE_WEBHOOK_SECRET
            )
        except (ValueError, stripe.error.SignatureVerificationError):
            return Response(status=status.HTTP_400_BAD_REQUEST)

        if event["type"] == "checkout.session.completed":
            session = event["data"]["object"]
            order_id = session.get("metadata", {}).get("order_id")
            if order_id:
                try:
                    order = Order.objects.get(id=order_id)
                except Order.DoesNotExist:
                    return Response(status=status.HTTP_200_OK)

                if order.status != Order.Status.PAID:
                    order.status = Order.Status.PAID
                    order.save()
                    for item in order.items.select_related("product"):
                        product = item.product
                        product.stock = max(product.stock - item.quantity, 0)
                        product.save()

        return Response(status=status.HTTP_200_OK)
