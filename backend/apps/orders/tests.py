from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APIClient
from decimal import Decimal
from unittest.mock import patch

from apps.accounts.models import User
from apps.categories.models import Category
from apps.foods.models import FoodItem
from apps.cart.models import Cart, CartItem
from apps.orders.models import Order, OrderItem
from apps.payments.models import Payment


class OrderAPITest(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.customer = User.objects.create_user(
            username='cust', email='cust@test.com', password='pass1234', role='CUSTOMER'
        )
        self.admin = User.objects.create_superuser(
            username='admin', email='admin@test.com', password='pass1234', role='ADMIN'
        )
        self.cat = Category.objects.create(name='Burger')
        self.food = FoodItem.objects.create(
            name='Beef Burger', category=self.cat, price=Decimal('150.00'), is_available=True
        )
        self.cart = Cart.objects.create(user=self.customer)
        CartItem.objects.create(cart=self.cart, food=self.food, quantity=2)

    def authenticate(self, user):
        # JWT authentication - create a token manually for testing
        from rest_framework_simplejwt.tokens import AccessToken
        token = AccessToken.for_user(user)
        self.client.credentials(HTTP_AUTHORIZATION='Bearer ' + str(token))

    def test_place_order_success(self):
        self.authenticate(self.customer)
        url = reverse('order-list')
        response = self.client.post(url, {'payment_method': 'CASH'}, format='json')
        self.assertEqual(response.status_code, 201)
        self.assertTrue(Order.objects.filter(customer=self.customer).exists())
        self.assertEqual(CartItem.objects.filter(cart=self.cart).count(), 0)

    def test_empty_cart(self):
        self.cart.items.all().delete()
        self.authenticate(self.customer)
        url = reverse('order-list')
        response = self.client.post(url, {'payment_method': 'CASH'}, format='json')
        self.assertEqual(response.status_code, 400)

    def test_unavailable_food(self):
        self.food.is_available = False
        self.food.save()
        self.authenticate(self.customer)
        url = reverse('order-list')
        response = self.client.post(url, {'payment_method': 'CASH'}, format='json')
        self.assertEqual(response.status_code, 400)
        # Cart remains unchanged
        self.assertEqual(CartItem.objects.filter(cart=self.cart).count(), 1)

    @patch('apps.orders.views.place_order', side_effect=Exception('Boom'))
    def test_rollback_on_exception(self, mock_place):
        self.authenticate(self.customer)
        url = reverse('order-list')
        # Exception will be raised; verify nothing is saved in the database
        with self.assertRaises(Exception):
            self.client.post(url, {'payment_method': 'CASH'}, format='json')
        self.assertEqual(Order.objects.count(), 0)
        self.assertEqual(OrderItem.objects.count(), 0)
        self.assertEqual(Payment.objects.count(), 0)

    def test_customer_cannot_see_others_order(self):
        other = User.objects.create_user(username='other', email='o@test.com', password='p', role='CUSTOMER')
        order = Order.objects.create(order_number='ORD-X', customer=other, total_amount=Decimal('100.00'))
        self.authenticate(self.customer)
        url = reverse('order-detail', kwargs={'pk': order.id})
        response = self.client.get(url)
        self.assertEqual(response.status_code, 404)
