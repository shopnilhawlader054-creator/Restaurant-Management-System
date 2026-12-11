from rest_framework import serializers

from .models import RestaurantTable


class TableSerializer(serializers.ModelSerializer):
    """Serializer for RestaurantTable.

    - capacity >= 1
    - status must be one of AVAILABLE / RESERVED / OCCUPIED
    """

    class Meta:
        model = RestaurantTable
        fields = (
            "id",
            "table_number",
            "capacity",
            "status",
            "created_at",
            "updated_at",
        )
        read_only_fields = ("id", "created_at", "updated_at")

    def validate_capacity(self, value):
        if value is None or value < 1:
            raise serializers.ValidationError("Capacity must be at least 1.")
        return value

    def validate_status(self, value):
        valid = dict(RestaurantTable.Status.choices)
        if value not in valid:
            raise serializers.ValidationError(
                f"Invalid status. Choose from: {list(valid)}."
            )
        return value