# customers app serializers for Phase 6 - Customers & Dashboard

from rest_framework import serializers
from apps.accounts.models import User


class CustomerSerializer(serializers.ModelSerializer):
    """
    Serializer for Customer user model.
    Password is never exposed in responses.
    Only includes non-sensitive user fields.
    """

    class Meta:
        model = User
        fields = [
            "id", "username", "email", "first_name", "last_name", "role",
        ]
        read_only_fields = ["id", "username", "email", "role", "first_name", "last_name",]



