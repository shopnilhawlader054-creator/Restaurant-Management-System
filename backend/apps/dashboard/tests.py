from django.test import TestCase


from django.test import TestCase
from rest_framework import status
from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase

User = get_user_model()


class DashboardStatsTest(APITestCase):
    """Test dashboard stats endpoint for admin."""

    def setUp(self):
        self.admin = User.objects.create_superuser(
            username="admin",
            email="admin@example.com",
            password="adminpass",
            role="ADMIN",
        )
        from apps.orders.models import Order
        from apps.cart.models import Cart, CartItem
        from apps.foods.models import FoodItem
        from apps.accounts.models import User as UserModel

        # Create customer
        self.customer = UserModel.objects.create_user(
            username="customer",
            email="c@example.com",
            password="pass1",
            role="CUSTOMER",
        )

        # Create a food item
        food = FoodItem.objects.create(
            name="Pizza",
            description="Cheese pizza",
            price=10.00,
            is_available=True,
        )

        # Create cart and order for customer
        cart = Cart.objects.create(user=self.customer)
        CartItem.objects.create(cart=cart, food=food, quantity=2)

        from django.utils import timezone
        order = Order.objects.create(
            order_number="ORD-TEST-001",
            customer=self.customer,
            total_amount=20.00,
            status=Order.Status.COMPLETED,
            created_at=timezone.now(),
        )

        self.client.force_authenticate(user=self.admin)

    def test_admin_dashboard_stats(self):
        """Admin should be able to get dashboard stats."""
        response = self.client.get("/api/dashboard/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("total_customers", response.data)
        self.assertIn("total_orders", response.data)
