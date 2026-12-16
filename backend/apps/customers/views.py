# customers app views for Phase 6 - Customers & Dashboard

from rest_framework import viewsets
from apps.accounts.models import User
from .serializers import CustomerSerializer


from .selectors import customers_qs
from apps.common.permissions import IsAdminRole


class CustomerViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for viewing and listing customers.
    Only admin can access this view.
    Admin specifying another user's ID will get 404 (not 403),
    as the queryset is filtered to admin's view only.
    """
    queryset = customers_qs()
    serializer_class = CustomerSerializer
    permission_classes = [IsAdminRole]
    lookup_field = "id"


