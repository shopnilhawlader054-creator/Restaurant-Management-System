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
        extra_kwargs = {
            "name": {"required": True, "allow_blank": False},
            "description": {"required": True, "allow_blank": False},
            "price": {"required": True, "min_value": Decimal("0.01")},
            "image": {"required": True},
        }

    def validate_name(self, value):
        value = (value or "").strip()
        if not value:
            raise serializers.ValidationError("Food name cannot be empty.")
        return value

    def validate_price(self, value):
        try:
            value = Decimal(str(value))
        except (InvalidOperation, TypeError, ValueError):
            raise serializers.ValidationError("Price must be a valid decimal number.")
        if value <= 0:
            raise serializers.ValidationError("Price must be greater than 0.")
        quantized = value.quantize(Decimal("0.01"))
        if value != quantized:
            raise serializers.ValidationError("Price can have at most 2 decimal places.")
        return quantized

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
