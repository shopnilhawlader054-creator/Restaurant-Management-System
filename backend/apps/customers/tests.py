from django.test import TestCase


from django.test import TestCase
from rest_framework import status
from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase

User = get_user_model()


class CustomerListTest(APITestCase):
    """Test customer listing for admin."""

    def setUp(self):
        self.admin = User.objects.create_superuser(
            username="admin",
            email="admin@example.com",
            password="adminpass",
            role="ADMIN",
        )
        self.customer1 = User.objects.create_user(
            username="customer1",
            email="c1@example.com",
            password="pass1",
            role="CUSTOMER",
        )
        self.customer2 = User.objects.create_user(
            username="customer2",
            email="c2@example.com",
            password="pass1",
            role="CUSTOMER",
        )
        self.client.force_authenticate(user=self.admin)

    def test_admin_list_customers(self):
        """Admin should be able to list all customers."""
        response = self.client.get("/api/customers/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertGreaterEqual(len(response.data), 2)

    def test_admin_retrieve_customer(self):
        """Admin should be able to retrieve a specific customer."""
        response = self.client.get(f"/api/customers/{self.customer1.id}/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(response.data["username"], "customer1")

    def test_admin_retrieve_another_admin_404(self):
        """Admin should get 404 when requesting another admin's ID."""
        response = self.client.get(f"/api/customers/{self.admin.id}/")
        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)


class CustomerDashboardTest(APITestCase):
    """Test dashboard stats for admin."""

    def setUp(self):
        self.admin = User.objects.create_superuser(
            username="admin",
            email="admin@example.com",
            password="adminpass",
            role="ADMIN",
        )
        # Create some orders for testing
        from apps.orders.models import Order
        from apps.cart.models import Cart, CartItem
        from apps.foods.models import FoodItem

        # Create admin and customer
        from apps.accounts.models import User as UserModel
        self.admin_user = UserModel.objects.create_superuser(
            username="admin",
            email="admin@example.com",
            password="adminpass",
            role="ADMIN",
        )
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

        self.client.force_authenticate(user=self.admin_user)

    def test_admin_dashboard_stats(self):
        """Admin should be able to get dashboard stats."""
        response = self.client.get("/api/dashboard/")
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn("total_customers", response.data)
        self.assertIn("total_orders", response.data)
