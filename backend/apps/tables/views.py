from rest_framework import viewsets

from apps.common.permissions import IsAdminRole
from .models import RestaurantTable
from .serializers import TableSerializer


class TableViewSet(viewsets.ModelViewSet):
    """RestaurantTable CRUD.

    - All actions: IsAdminRole only.
    - PATCH to change status.
    """

    serializer_class = TableSerializer
    lookup_field = "pk"
    permission_classes = [IsAdminRole]

    def get_queryset(self):
        return RestaurantTable.objects.all().order_by("table_number")