from decimal import Decimal
from rest_framework import serializers
from apps.cart.services import calculate_totals

from .models import Cart, CartItem


class CartItemAddSerializer(serializers.Serializer):
    """Serializer for adding an item to cart.

    Only accepts food_id and quantity. price/total/user are ignored.
    """
    food_id = serializers.IntegerField(required=True)
    quantity = serializers.IntegerField(required=True, min_value=1)

    def validate_food_id(self, value):
        from apps.foods.models import FoodItem
        try:
            FoodItem.objects.get(pk=value)
        except FoodItem.DoesNotExist:
            raise serializers.ValidationError("Food item not found.")
        return value


class CartItemUpdateSerializer(serializers.Serializer):
    """Serializer for updating cart item quantity.

    Only accepts quantity.
    """
    quantity = serializers.IntegerField(required=True, min_value=1)


class CartItemSerializer(serializers.ModelSerializer):
    """Read-only serializer for a cart item with food summary and subtotal."""
    food_id = serializers.IntegerField(source='food.id', read_only=True)
    food_name = serializers.CharField(source='food.name', read_only=True)
    food_price = serializers.DecimalField(source='food.price', max_digits=10, decimal_places=2, read_only=True)
    is_available = serializers.BooleanField(source='food.is_available', read_only=True)
    food_image_url = serializers.ImageField(source='food.image', read_only=True, allow_null=True)
    subtotal = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = CartItem
        fields = ('id', 'food_id', 'food_name', 'food_price', 'quantity', 'is_available', 'food_image_url', 'subtotal')

    def get_subtotal(self, obj):
        price = obj.food.price if obj.food else Decimal('0.00')
        return str((price * obj.quantity).quantize(Decimal('0.01')))


class CartSerializer(serializers.ModelSerializer):
    """Read-only cart serializer with items, subtotal, total, has_unavailable_items."""
    items = CartItemSerializer(many=True, read_only=True)
    subtotal = serializers.SerializerMethodField(read_only=True)
    total = serializers.SerializerMethodField(read_only=True)
    has_unavailable_items = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = Cart
        fields = ('id', 'items', 'subtotal', 'total', 'has_unavailable_items', 'updated_at')
        read_only_fields = fields

    def get_subtotal(self, obj):
        from apps.cart.services import calculate_totals
        return str(calculate_totals(obj)['subtotal'])

    def get_total(self, obj):
        from apps.cart.services import calculate_totals
        return str(calculate_totals(obj)['total'])

    def get_has_unavailable_items(self, obj):
        from apps.cart.services import calculate_totals
        return calculate_totals(obj)['has_unavailable_items']