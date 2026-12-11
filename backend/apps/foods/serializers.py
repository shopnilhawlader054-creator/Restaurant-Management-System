import os
from decimal import Decimal, InvalidOperation

from rest_framework import serializers

from apps.categories.models import Category
from .models import FoodItem


MAX_IMAGE_SIZE = 5 * 1024 * 1024  # 5 MB
ALLOWED_IMAGE_CONTENT_TYPES = {"image/jpeg", "image/png", "image/webp", "image/gif"}


class FoodSerializer(serializers.ModelSerializer):
    """Serializer for FoodItem.

    Read  -> category (id) + category_name
    Write -> category (PK)
    - price > 0, max 2 decimal places (FOOD-08/09/10/11).
    - image type/size validation (FOOD-14/15).
    Client-supplied price/total/role/status/customer are never trusted.
    """

    category = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(),
        required=True,
        allow_null=False,
    )
    category_name = serializers.CharField(source="category.name", read_only=True)

    class Meta:
        model = FoodItem
        fields = (
            "id",
            "name",
            "description",
            "image",
            "category",
            "category_name",
            "price",
            "is_available",
            "created_at",
            "updated_at",
        )
        read_only_fields = ("id", "category_name", "created_at", "updated_at")

    def validate_image(self, value):
        if value is None:
            raise serializers.ValidationError("Image is required.")
        content_type = getattr(value, "content_type", "") or ""
        if content_type.lower() not in ALLOWED_IMAGE_CONTENT_TYPES:
            raise serializers.ValidationError("Image must be JPEG, PNG, WEBP or GIF.")
        size = getattr(value, "size", None)
        if size is not None and size > MAX_IMAGE_SIZE:
            raise serializers.ValidationError("Image size must not exceed 5 MB.")
        name = getattr(value, "name", "") or ""
        base = os.path.basename(name)
        if not base or base != name:
            raise serializers.ValidationError("Image file name is not valid.")
        return value
