from rest_framework import viewsets, status, parsers
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from apps.common.permissions import IsAdminRole
from apps.foods.selectors import foods_visible_to
from .models import FoodItem
from .serializers import FoodSerializer


class FoodViewSet(viewsets.ModelViewSet):
    """
    FoodItem CRUD.
    - list/retrieve: AllowAny (public). Queryset filtered by foods_visible_to().
    - create/update/destroy: IsAdminRole only.
    - Supports multipart image upload and PATCH is_available.
    """

    serializer_class = FoodSerializer
    lookup_field = "pk"
    parser_classes = [parsers.MultiPartParser, parsers.FormParser, parsers.JSONParser]

    def get_permissions(self):
        if self.action in ("list", "retrieve"):
            permission_classes = [AllowAny]
        else:
            permission_classes = [IsAdminRole]
        return [permission() for permission in permission_classes]

    def get_queryset(self):
        return foods_visible_to(self.request.user)

    def perform_create(self, serializer):
        serializer.save()

    def perform_update(self, serializer):
        serializer.save()

    def destroy(self, request, *args, **kwargs):
        instance = self.get_object()
        self.perform_destroy(instance)
        return Response(status=status.HTTP_204_NO_CONTENT)
