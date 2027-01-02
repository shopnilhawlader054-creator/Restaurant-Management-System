from rest_framework import serializers
from .models import Payment


class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = ["id", "order", "method", "status", "amount", "created_at", "updated_at"]
        read_only_fields = fields


class PaymentStatusSerializer(serializers.Serializer):
    status = serializers.ChoiceField(choices=["PENDING", "PAID"])