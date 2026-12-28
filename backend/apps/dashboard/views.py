from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from apps.common.permissions import IsAdminRole
from .serializers import DashboardSerializer
from .selectors import dashboard_stats


class DashboardView(viewsets.ViewSet):
    """
    Dashboard stats view.
    Only admin can access this view.
    """
    permission_classes = [IsAdminRole]

    def list(self, request):
        stats = dashboard_stats()
        print(stats)
        serializer = DashboardSerializer(stats)
        return Response(serializer.data)

    def retrieve(self, request, pk=None):
        """Not used - kept for ViewSet compatibility."""
        return Response({})

