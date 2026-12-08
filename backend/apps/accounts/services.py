from django.contrib.auth import get_user_model
from django.db import transaction


def register_customer(data):
    """Register a new customer user. Always assigns role=CUSTOMER."""
    User = get_user_model()
    with transaction.atomic():
        user = User.objects.create_user(
            username=data.get('username'),
            email=data.get('email', ''),
            password=data.get('password'),
            first_name=data.get('first_name', ''),
            last_name=data.get('last_name', ''),
        )
        user.role = User.Role.CUSTOMER
        user.save(update_fields=['role'])
    return user
