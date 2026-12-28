from rest_framework import serializers
from apps.orders.models import Order


class DashboardOrderSerializer(serializers.ModelSerializer):
    customer_email = serializers.EmailField(source="customer.email", read_only=True)

    class Meta:
        model = Order
        fields = [
            "id",
            "order_number",
            "customer_email",
            "status",
            "total_amount",
            "created_at",
        ]


class DashboardSerializer(serializers.Serializer):
    """Serializer for dashboard statistics returned by DashboardView."""
    total_foods = serializers.IntegerField()
    total_categories = serializers.IntegerField()
    total_customers = serializers.IntegerField()
    total_orders = serializers.IntegerField()
    todays_orders = serializers.IntegerField()
    total_sales = serializers.DecimalField(max_digits=12, decimal_places=2)
    orders = DashboardOrderSerializer(source="recent_orders", many=True)