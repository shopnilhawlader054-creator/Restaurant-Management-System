from rest_framework import serializers
from .models import Order, OrderItem
from apps.payments.models import Payment


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ['food', 'food_name', 'quantity', 'unit_price', 'subtotal','food_image_url']
        read_only_fields = fields


class PaymentSerializer(serializers.ModelSerializer):
    order_number = serializers.CharField(source="order.order_number", read_only=True)
    order_status = serializers.CharField(source="order.status", read_only=True)
    class Meta:
        model = Payment
        fields = ['id', 'method', 'status', 'amount', 'created_at', 'updated_at',"order_number","order_status",]
        read_only_fields = fields


class OrderListSerializer(serializers.ModelSerializer):
    
    class Meta:
        model = Order
        fields = ['id', 'order_number', 'total_amount', 'status', 'created_at']
        read_only_fields = fields


class OrderDetailSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    payment = PaymentSerializer(read_only=True)

    class Meta:
        model = Order
        fields = [
            'id', 'order_number', 'customer', 'total_amount',
            'status', 'created_at', 'items', 'payment',
        ]


class PlaceOrderSerializer(serializers.Serializer):
    """
    Accepts checkout details and payment_method.
    Client-provided price/total/status/customer are ignored.
    """
    payment_method = serializers.ChoiceField(choices=Payment.Method.choices)

class OrderStatusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Order
        fields = ['status']


class PaymentStatusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = ['status']


class BillSerializer(serializers.Serializer):
    """Read-only bill serializer"""
    order_number = serializers.CharField()
    customer = serializers.CharField()
    total_amount = serializers.DecimalField(max_digits=10, decimal_places=2)
    status = serializers.CharField()
    items = serializers.ListField()
    payment_method = serializers.CharField()
    payment_status = serializers.CharField()
    created_at = serializers.DateTimeField()
