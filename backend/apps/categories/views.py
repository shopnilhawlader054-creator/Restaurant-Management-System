from django.db.models import ProtectedError
from rest_framework import viewsets, status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from apps.common.permissions import IsAdminRole
from .models import Category
from .serializers import CategorySerializer


class CategoryViewSet(viewsets.ModelViewSet):
    """
    Category CRUD.
    - list/retrieve: AllowAny (public)
    - create/update/destroy: IsAdminRole only
    - On destroy: if foods exist under this category, ProtectedError is caught
      and a clear 400 message is returned (CAT-06).
    """

    serializer_class = CategorySerializer
    lookup_field = "pk"

    def get_permissions(self):
        if self.action in ("list", "retrieve"):
            permission_classes = [AllowAny]
        else:
            permission_classes = [IsAdminRole]
        return [permission() for permission in permission_classes]

    def get_queryset(self):
        return Category.objects.all()

    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        try:
            self.perform_destroy(instance)
        except ProtectedError:
            return Response(
                {"detail": "আগে এই Category-র Food সরান/বদলান, তারপর Category ডিলিট করুন।"},
                status=status.HTTP_400_BAD_REQUEST,
            )
        return Response(status=status.HTTP_204_NO_CONTENT)
