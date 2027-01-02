from django.db import transaction
from rest_framework.exceptions import ValidationError
from .models import Payment


def create_payment_for_order(order, method):
    return Payment.objects.create(
        order=order,
        method=method,
        status=Payment.Status.PENDING,
        amount=order.total_amount,
    )


@transaction.atomic
def update_payment_status(payment, status):
    valid_statuses = {Payment.Status.PENDING, Payment.Status.PAID}
    if status not in valid_statuses:
        raise ValidationError({"status": "Invalid payment status. Allowed: PENDING, PAID."})

    payment.status = status
    payment.save(update_fields=["status"])
    return payment