from rest_framework import permissions


class IsOwnerOrReadOnly(permissions.BasePermission):
    """Seul le vendeur propriétaire peut modifier/supprimer son annonce."""

    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.seller_id == request.user.id
