from rest_framework import serializers

from .models import Category, Product


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name", "slug"]


class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(), source="category", write_only=True
    )
    seller_username = serializers.ReadOnlyField(source="seller.username")

    class Meta:
        model = Product
        fields = [
            "id",
            "title",
            "description",
            "price",
            "stock",
            "image",
            "is_active",
            "is_available",
            "category",
            "category_id",
            "seller",
            "seller_username",
            "created_at",
        ]
        read_only_fields = ["seller", "created_at"]
