# customers app serializers for Phase 6 - Customers & Dashboard

from rest_framework import serializers
from .models import User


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
        read_only_fields = ["id", "username", "email", "role", "date_joined"]

    def to_representation(self, instance):
        """Ensure password is never returned in response."""
        representation = super().to_representation(instance)
        # Password field is not included in fields, so it won't be exposed
        return representation


class UserSerializer(serializers.ModelSerializer):
    """
    Read-only serializer for user details (used in dashboard, etc).
    Password/hash is never included.
    """

    class Meta:
        model = User
        fields = [
            "id", "username", "email", "first_name", "last_name", "role"
        ]
        read_only_fields = ["id", "username", "email", "role", "date_joined"]
