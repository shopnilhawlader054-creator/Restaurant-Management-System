from decimal import Decimal
from django.db.models import Count, DecimalField, Sum, Value
from django.db.models.functions import Coalesce
from django.utils import timezone
from apps.accounts.models import User
from apps.orders.models import Order


def customers_qs():
    """Return queryset of users with role=CUSTOMER, annotated with orders_count."""
    return User.objects.filter(role="CUSTOMER").annotate(
        orders_count=Count("orders")
    )


def dashboard_stats():
    """Return dictionary of stats for dashboard page."""
    today = timezone.localdate()

    from apps.foods.models import FoodItem
    from apps.categories.models import Category

    total_foods = FoodItem.objects.count()
    total_categories = Category.objects.count()
    total_customers = User.objects.filter(role="CUSTOMER").count()
    total_orders = Order.objects.count()
    todays_orders = Order.objects.filter(
        created_at__date=today
    ).count()
    total_sales = Order.objects.filter(
        status=Order.Status.COMPLETED
    ).aggregate(
        total=Coalesce(
            Sum("total_amount"),
            Value(Decimal("0.00")),
            output_field=DecimalField(max_digits=12, decimal_places=2),
        )
    )["total"]
    recent_orders = Order.objects.select_related(
        "customer"
    ).order_by("-created_at")[:10]

    return {
        "total_foods": total_foods,
        "total_categories": total_categories,
        "total_customers": total_customers,
        "total_orders": total_orders,
        "todays_orders": todays_orders,
        "total_sales": total_sales,
        "recent_orders": recent_orders,
    }