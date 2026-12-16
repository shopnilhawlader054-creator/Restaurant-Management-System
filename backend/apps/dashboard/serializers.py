from rest_framework import serializers

from .models import *

class DashboardSerializer(serializers.Serializer):
    """Serializer for dashboard statistics returned by DashboardView."""
    total_foods = serializers.IntegerField()
    total_categories = serializers.IntegerField()
    total_customers = serializers.IntegerField()
    total_orders = serializers.IntegerField()
    todays_orders = serializers.IntegerField()
    total_sales = serializers.DecimalField(max_digits=12, decimal_places=2)
    recent_orders = serializers.ListField(child=serializers.DictField())
