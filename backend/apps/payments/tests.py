from decimal import Decimal
from unittest.mock import patch
from django.contrib.auth import get_user_model
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase
from orders.models import Order, Payment
from orders.services import place_order

User = get_user_model()


class PaymentTests(APITestCase):
    def setUp(self):
        self.admin = User.objects.create_user(
            username="admin", password="password123", role="ADMIN"
        )
        self.customer = User.objects.create_user(
            username="customer", password="password123", role="CUSTOMER"
        )
        self.order = Order.objects.create(
            customer=self.customer,
            order_number="ORD-20270102-000001",
            total_amount=Decimal("500.00"),
            status="PENDING",
        )
        self.payment = Payment.objects.create(
            order=self.order,
            method="CASH",
            status="PENDING",
            amount=Decimal("500.00"),
        )

    def test_pay_list_requires_admin(self):
        self.client.force_authenticate(user=self.customer)
        url = reverse("payment-list")
        res = self.client.get(url)
        self.assertEqual(res.status_code, status.HTTP_403_FORBIDDEN)

        self.client.force_authenticate(user=self.admin)
        res = self.client.get(url)
        self.assertEqual(res.status_code, status.HTTP_200_OK)

    def test_pay_patch_status_pending_to_paid(self):
        self.client.force_authenticate(user=self.admin)
        url = reverse("payment-detail", kwargs={"pk": self.payment.pk})
        res = self.client.patch(url, {"status": "PAID"}, format="json")
        self.assertEqual(res.status_code, status.HTTP_200_OK)
        self.payment.refresh_from_db()
        self.assertEqual(self.payment.status, "PAID")

    def test_pay_patch_invalid_status_returns_400(self):
        self.client.force_authenticate(user=self.admin)
        url = reverse("payment-detail", kwargs={"pk": self.payment.pk})
        res = self.client.patch(url, {"status": "INVALID"}, format="json")
        self.assertEqual(res.status_code, status.HTTP_400_BAD_REQUEST)

    def test_pay_rollback_on_payment_creation_failure(self):
        initial_orders = Order.objects.count()
        initial_payments = Payment.objects.count()

        with patch("orders.models.Payment.objects.create", side_effect=RuntimeError("DB fail")):
            with self.assertRaises(RuntimeError):
                place_order(user=self.customer, payment_method="CASH")

        self.assertEqual(Order.objects.count(), initial_orders)
        self.assertEqual(Payment.objects.count(), initial_payments)