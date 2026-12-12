from django.urls import reverse
from rest_framework.test import APITestCase, APIClient
from rest_framework import status
from django.contrib.auth import get_user_model
from apps.categories.models import Category
from apps.foods.models import FoodItem
from apps.cart.models import Cart, CartItem


User = get_user_model()


class CartAPITests(APITestCase):
    """CART-* test cases."""

    def setUp(self):
        self.customer = User.objects.create_user(
            username="customer",
            email="customer@example.com",
            password="custpass123",
            role="CUSTOMER",
        )
        self.other_customer = User.objects.create_user(
            username="other",
            email="other@example.com",
            password="otherpass123",
            role="CUSTOMER",
        )
        self.client = APIClient()
        self.client.force_authenticate(user=self.customer)
        self.category = Category.objects.create(name="Burger")
        self.food_available = FoodItem.objects.create(
            name="Available Burger",
            description="Tasty",
            image="foods/test.jpg",
            category=self.category,
            price="10.00",
            is_available=True,
        )
        self.food_unavailable = FoodItem.objects.create(
            name="Unavailable Burger",
            description="Tasty",
            image="foods/test.jpg",
            category=self.category,
            price="12.00",
            is_available=False,
        )

    def _cart_url(self):
        return reverse("cart")

    def _items_url(self):
        return reverse("cart-items")

    def _item_detail_url(self, item_id):
        return reverse("cart-item-detail", kwargs={"item_id": item_id})

    # --- CART-01: Customer adds item to cart ---
    def test_cart_01_add_item(self):
        url = self._items_url()
        resp = self.client.post(
            url, {"food_id": self.food_available.id, "quantity": 2}, format="json"
        )
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED, resp.data)
        self.assertTrue(CartItem.objects.filter(food=self.food_available).exists())

    # --- CART-02: Adding same item again merges quantity ---
    def test_cart_02_merge_quantity(self):
        url = self._items_url()
        self.client.post(url, {"food_id": self.food_available.id, "quantity": 2}, format="json")
        resp = self.client.post(url, {"food_id": self.food_available.id, "quantity": 3}, format="json")
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED, resp.data)
        item = CartItem.objects.get(food=self.food_available)
        self.assertEqual(item.quantity, 5)

    # --- CART-03: Add unavailable food -> 400 ---
    def test_cart_03_add_unavailable_food(self):
        url = self._items_url()
        resp = self.client.post(
            url, {"food_id": self.food_unavailable.id, "quantity": 1}, format="json"
        )
        self.assertEqual(resp.status_code, status.HTTP_400_BAD_REQUEST, resp.data)

    # --- CART-04: Zero/negative quantity -> 400 ---
    def test_cart_04_invalid_quantity(self):
        url = self._items_url()
        resp = self.client.post(
            url, {"food_id": self.food_available.id, "quantity": 0}, format="json"
        )
        self.assertEqual(resp.status_code, status.HTTP_400_BAD_REQUEST, resp.data)

    # --- CART-05: Customer cannot see other customer's cart items -> 404 ---
    def test_cart_05_other_customer_item_404(self):
        Cart.objects.create(user=self.other_customer)
        item = CartItem.objects.create(
            cart=Cart.objects.get(user=self.other_customer),
            food=self.food_available,
            quantity=1,
        )
        url = self._item_detail_url(item.id)
        resp = self.client.patch(url, {"quantity": 2}, format="json")
        self.assertEqual(resp.status_code, status.HTTP_404_NOT_FOUND, resp.data)

    # --- CART-06: Update quantity ---
    def test_cart_06_update_quantity(self):
        cart = Cart.objects.create(user=self.customer)
        item = CartItem.objects.create(cart=cart, food=self.food_available, quantity=1)
        url = self._item_detail_url(item.id)
        resp = self.client.patch(url, {"quantity": 5}, format="json")
        self.assertEqual(resp.status_code, status.HTTP_200_OK, resp.data)
        item.refresh_from_db()
        self.assertEqual(item.quantity, 5)

    # --- CART-07: Remove item ---
    def test_cart_07_remove_item(self):
        cart = Cart.objects.create(user=self.customer)
        item = CartItem.objects.create(cart=cart, food=self.food_available, quantity=1)
        url = self._item_detail_url(item.id)
        resp = self.client.delete(url)
        self.assertEqual(resp.status_code, status.HTTP_200_OK, resp.data)
        self.assertFalse(CartItem.objects.filter(id=item.id).exists())

    # --- CART-08: Cart totals ---
    def test_cart_08_totals(self):
        cart = Cart.objects.create(user=self.customer)
        CartItem.objects.create(cart=cart, food=self.food_available, quantity=2)
        url = self._cart_url()
        resp = self.client.get(url)
        self.assertEqual(resp.status_code, status.HTTP_200_OK, resp.data)
        self.assertEqual(resp.data["subtotal"], "20.00")
        self.assertEqual(resp.data["total"], "20.00")

    # --- CART-09: Unauthenticated access -> 401/403 ---
    def test_cart_09_unauthenticated(self):
        self.client.force_authenticate(user=None)
        url = self._cart_url()
        resp = self.client.get(url)
        self.assertIn(resp.status_code, [status.HTTP_401_UNAUTHORIZED, status.HTTP_403_FORBIDDEN])