from decimal import Decimal
from urllib import request
from django.db import transaction
from django.utils import timezone
import random
import string
from datetime import date

from rest_framework.exceptions import ValidationError

from apps.cart.services import calculate_totals
from apps.cart.models import Cart, CartItem
from .models import Order, OrderItem
from apps.payments.models import Payment


def generate_order_number() -> str:
    """
    Generates order number.
    Format: ORD-YYYYMMDD-XXXXXX (e.g., ORD-20261213-A1B2C3)
    Retries on duplicate.
    """
    today = date.today().strftime('%Y%m%d')
    while True:
        suffix = ''.join(random.choices(string.digits + string.ascii_uppercase, k=6))
        number = f'ORD-{today}-{suffix}'
        if not Order.objects.filter(order_number=number).exists():
            return number


@transaction.atomic
def place_order(user, order_data):
    """
    Creates order from cart.

    Steps:
    1. Find user's cart (locked with select_for_update)
    2. Check if cart is empty
    3. Get totals and unavailable_items from calculate_totals(cart)
    4. Cancel order + error message if unavailable food exists
    5. Create Order, OrderItem, Payment (@transaction.atomic)
    6. Delete cart items

    Returns: created Order object
    """
    # Step 1: Find user's cart (lock to avoid race condition)
    try:
        # চেকআউটের সময় একই ইউজারের কার্টে একসাথে দুইটা রিকোয়েস্ট পড়লে ডাবল অর্ডার/রেস কন্ডিশন ঠেকাতে রো-টা লক করে
        cart = Cart.objects.select_for_update().get(user=user)
    except Cart.DoesNotExist:
        raise ValidationError({'detail': 'Cart is empty'})

    # Step 2: Check if cart is empty
    if not cart.items.exists():
        raise ValidationError({'detail': 'Cart is empty'})

    # Step 3: Get totals and unavailable_items from calculate_totals
    totals = calculate_totals(cart)

    # Step 4: Cancel order + error message if unavailable food exists
    if totals['has_unavailable_items']:
        raise ValidationError({
            'detail': 'Some foods are not available',
            'has_unavailable_items': totals['has_unavailable_items'],
        })

    # Step 5: Create Order (PENDING status)
    order = Order.objects.create(
        order_number=generate_order_number(),
        customer=user,
        total_amount=totals['total'],
        status=Order.Status.PENDING,
    )

    # Step 6: Create OrderItem (unit_price taken from database)
    order_items = []
    for item in cart.items.select_related('food').all():
        image_path = item.food.image.url if item.food.image else ''
        unit_price = item.food.price
        order_items.append(
            OrderItem(
                order=order,
                food=item.food,
                food_image_url=image_path,
                food_name=item.food.name,
                quantity=item.quantity,
                unit_price=unit_price,
                subtotal=unit_price * item.quantity,
            )
        )
    # লুপে আলাদা save() না করে, সব OrderItem একবারে ডাটাবেজে সেভ করে (১টা INSERT কুয়েরিতে)
    OrderItem.objects.bulk_create(order_items)

    # Step 7: Create Payment
    payment_method = order_data['payment_method']
    valid_statuses = [choice[0] for choice in Payment.Method.choices]
    if payment_method not in valid_statuses:
        raise ValidationError({
            'status': f'Invalid method. Choose from {valid_statuses}'
        })
    Payment.objects.create(
        order=order,
        method=payment_method,
        status=Payment.Status.PENDING,
        amount=totals['total'],
    )

    # Step 8: Delete cart items (after successful order)
    cart.items.all().delete()

    return order


def update_status(order, status: str):
    """
    Updates order status.
    MVP allows transition to any valid status.
    """
    valid_statuses = [choice[0] for choice in Order.Status.choices]
    if status not in valid_statuses:
        raise ValidationError({
            'status': f'Invalid status. Choose from {valid_statuses}'
        })
    order.status = status
    order.save(update_fields=['status','updated_at'])
    return order


def update_payment_status(payment, status: str):
    """
    Updates payment status (PENDING / PAID).
    """
    valid_statuses = [choice[0] for choice in Payment.Status.choices]
    if status not in valid_statuses:
        raise ValidationError({
            'status': f'Invalid status. Choose from {valid_statuses}'
        })
    payment.status = status
    payment.save(update_fields=['status', 'updated_at'])
    return payment


def build_bill(order) -> dict:
    """
    Creates bill dictionary for order.
    """
    return {
        'order_number': order.order_number,
        'customer': order.customer.username,
        'total_amount': str(order.total_amount),
        'status': order.status,
        'created_at': order.created_at.isoformat() if order.created_at else None,
        'items': [
            {
                'food_name': item.food_name,
                'quantity': item.quantity,
                'unit_price': str(item.unit_price),
                'subtotal': str(item.subtotal),
            }
            for item in order.items.all()
        ],
        'payment': {
            'method': order.payment.method,
            'status': order.payment.status,
            'amount': str(order.payment.amount),
        },
    }