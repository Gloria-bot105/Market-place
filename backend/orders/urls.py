from django.urls import path

from .views import CheckoutView, MyOrdersView, StripeWebhookView

urlpatterns = [
    path("orders/checkout/", CheckoutView.as_view(), name="checkout"),
    path("orders/mine/", MyOrdersView.as_view(), name="my-orders"),
    path("stripe/webhook/", StripeWebhookView.as_view(), name="stripe-webhook"),
]
