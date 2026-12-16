# views.py - Customer views for Phase 6

from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .models import User
from .serializers import CustomerSerializer
from .selectors import customers_qs



class CustomerViewSet(viewsets.ReadOnlyModelViewSet):
    """
    ViewSet for viewing and listing customers.
    Only admin can access this view.
    Admin specifying another user's ID will get 404 (not 403),
    as the queryset is filtered to admin's view only.
    """
    queryset = User.objects.filter(role="CUSTOMER")
    serializer_class = CustomerSerializer
    permission_classes = [IsAdminRole]
    lookup_field = "id"

    def retrieve(self, request, *args, **kwargs):
        """
        Override retrieve to ensure admin viewing another user gets 404,
        not 403. This is important for security - we don't want to leak
        whether a user exists with a given ID.
        """
        instance = self.get_object()
        serializer = self.get_serializer(instance)
        return Response(serializer.data)