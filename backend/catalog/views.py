from rest_framework import permissions, viewsets
from rest_framework.filters import SearchFilter
from django_filters.rest_framework import DjangoFilterBackend

from .models import Category, Product
from .permissions import IsOwnerOrReadOnly
from .serializers import CategorySerializer, ProductSerializer


class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    """GET /api/categories/"""

    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]


class ProductViewSet(viewsets.ModelViewSet):
    """
    GET    /api/products/            -> liste (filtrable ?category=slug&search=...)
    POST   /api/products/            -> créer une annonce (vendeur connecté)
    GET    /api/products/{id}/       -> détail
    PATCH  /api/products/{id}/       -> éditer (propriétaire uniquement)
    DELETE /api/products/{id}/       -> supprimer (propriétaire uniquement)
    GET    /api/products/mine/       -> mes annonces (vendeur connecté)
    """

    queryset = Product.objects.filter(is_active=True)
    serializer_class = ProductSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly, IsOwnerOrReadOnly]
    filter_backends = [DjangoFilterBackend, SearchFilter]
    filterset_fields = ["category__slug"]
    search_fields = ["title", "description"]

    def perform_create(self, serializer):
        serializer.save(seller=self.request.user)

    def get_queryset(self):
        qs = super().get_queryset()
        if self.request.query_params.get("mine") == "true" and self.request.user.is_authenticated:
            return Product.objects.filter(seller=self.request.user)
        return qs
