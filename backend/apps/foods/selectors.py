from .models import FoodItem
from apps.accounts.models import User


def foods_visible_to(user):
    """Return FoodItem queryset visible to the given user.

    Admin -> all foods; Customer/Guest -> only is_available=True foods.
    """
    foods = FoodItem.objects.all()
    if user.is_authenticated and user.role == User.Role.ADMIN:
        return foods
    return foods.filter(is_available=True)