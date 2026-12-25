from rest_framework import serializers
from .models import Order, OrderItem
from apps.payments.models import Payment


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ['food', 'food_name', 'quantity', 'unit_price', 'subtotal']
        read_only_fields = fields


class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = ['id', 'method', 'status', 'amount', 'created_at', 'updated_at']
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
    name = serializers.CharField(max_length=150, trim_whitespace=True)
    phone = serializers.CharField(max_length=20, trim_whitespace=True)
    address = serializers.CharField(trim_whitespace=True)

    def validate_name(self, value):
        if not value.strip():
            raise serializers.ValidationError("Name cannot be empty.")
        return value.strip()

    def validate_phone(self, value):
        cleaned = value.strip()
        if not cleaned.isdigit() or len(cleaned) != 11:
            raise serializers.ValidationError("Phone number must be exactly 11 digits.")
        return cleaned

    def validate_address(self, value):
        if not value.strip():
            raise serializers.ValidationError("Address cannot be empty.")
        return value.strip()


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
