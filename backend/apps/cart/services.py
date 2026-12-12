from decimal import Decimal, InvalidOperation
from django.db import transaction
from django.db.models import F, Sum
from apps.foods.models import FoodItem
from .models import Cart, CartItem


class CartError(Exception):
    pass


def get_or_create_cart(user):
    """Return the user's cart, creating it if it does not exist."""
    cart, _ = Cart.objects.get_or_create(user=user)
    return cart


@transaction.atomic
def add_item(user, food_id, quantity):
    """Add a food item to the user's cart.

    - food must exist and is_available=True else raise CartError (400).
    - if item already exists in cart, add quantity to existing row (no new row).
    - uses select_for_update to avoid race conditions.
    """
    if quantity < 1:
        raise CartError("Quantity must be at least 1.")

    try:
        food = FoodItem.objects.select_for_update().get(pk=food_id)
    except FoodItem.DoesNotExist:
        raise CartError("Food item not found.")

    if not food.is_available:
        raise CartError("This food item is not available.")

    cart = get_or_create_cart(user)

    with transaction.atomic():
        item, created = CartItem.objects.select_for_update().get_or_create(
            cart=cart,
            food=food,
            defaults={'quantity': quantity},
        )
        if not created:
            item.quantity = F('quantity') + quantity
            item.save(update_fields=['quantity'])
            item.refresh_from_db()

    return item


@transaction.atomic
def update_quantity(user, item_id, quantity):
    """Update quantity of a cart item. quantity must be >= 1."""
    if quantity < 1:
        raise CartError("Quantity must be at least 1.")

    try:
        item = CartItem.objects.select_for_update().get(
            pk=item_id, cart__user=user
        )
    except CartItem.DoesNotExist:
        raise CartError("Cart item not found.")

    item.quantity = quantity
    item.save(update_fields=['quantity'])
    return item


@transaction.atomic
def remove_item(user, item_id):
    """Remove a cart item belonging to the user."""
    try:
        item = CartItem.objects.get(pk=item_id, cart__user=user)
    except CartItem.DoesNotExist:
        raise CartError("Cart item not found.")

    item.delete()


def calculate_totals(cart):
    """Calculate subtotal and total from current food prices in DB."""
    items = cart.items.select_related('food').all()
    subtotal = Decimal('0.00')
    has_unavailable = False

    for item in items:
        price = item.food.price if item.food else Decimal('0.00')
        item_subtotal = price * item.quantity
        subtotal += item_subtotal
        if item.food and not item.food.is_available:
            has_unavailable = True

    subtotal = subtotal.quantize(Decimal('0.01'))
    total = subtotal.quantize(Decimal('0.01'))

    return {
        'subtotal': subtotal,
        'total': total,
        'has_unavailable_items': has_unavailable,
    }