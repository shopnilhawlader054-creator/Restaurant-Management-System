# selectors.py - Customer selectors for Phase 6

from apps.accounts.models import User


def customers_qs():
    """Return queryset of users with role=CUSTOMER, annotated with orders_count."""
    return User.objects.filter(role="CUSTOMER").annotate(
        orders_count=Count("orders")
    )