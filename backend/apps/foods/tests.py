import base64
import io
from PIL import Image
from django.urls import reverse
from django.core.files.uploadedfile import SimpleUploadedFile
from rest_framework.test import APITestCase, APIClient
from rest_framework import status
from django.contrib.auth import get_user_model
from apps.categories.models import Category
from apps.foods.models import FoodItem


User = get_user_model()


def _make_png(name="test.png"):
    buf = io.BytesIO()
    Image.new("RGB", (1, 1), color="red").save(buf, format="PNG")
    buf.seek(0)
    return SimpleUploadedFile(name, buf.read(), content_type="image/png")


class FoodAPITests(APITestCase):
    """FOOD-* test cases."""

    def setUp(self):
        self.admin = User.objects.create_superuser(
            username="admin", email="admin@example.com", password="adminpass123"
        )
        self.customer = User.objects.create_user(
            username="customer",
            email="customer@example.com",
            password="custpass123",
            role="CUSTOMER",
        )
        self.client = APIClient()
        self.category = Category.objects.create(name="Burger")

    def _auth_admin(self):
        self.client.force_authenticate(user=self.admin)

    def _auth_customer(self):
        self.client.force_authenticate(user=self.customer)

    def _make_food(self, **kwargs):
        data = dict(
            name="Test Food",
            description="desc",
            image="foods/test.jpg",
            category=self.category,
            price="10.00",
            is_available=True,
        )
        data.update(kwargs)
        return FoodItem.objects.create(**data)

    # --- FOOD-01: Customer/Guest sees only available foods ---
    def test_food_01_customer_sees_only_available(self):
        self._make_food(name="Available Burger", is_available=True)
        self._make_food(name="Unavailable Burger", is_available=False)
        url = reverse("food-list")
        self._auth_customer()
        resp = self.client.get(url)
        self.assertEqual(resp.status_code, status.HTTP_200_OK, resp.data)
        names = [f["name"] for f in resp.data["results"]]
        self.assertIn("Available Burger", names)
        self.assertNotIn("Unavailable Burger", names)

    # --- FOOD-02: Admin sees all foods (available + unavailable) ---
    def test_food_02_admin_sees_all(self):
        self._make_food(name="Available Burger", is_available=True)
        self._make_food(name="Unavailable Burger", is_available=False)
        url = reverse("food-list")
        self._auth_admin()
        resp = self.client.get(url)
        self.assertEqual(resp.status_code, status.HTTP_200_OK, resp.data)
        names = [f["name"] for f in resp.data["results"]]
        self.assertIn("Available Burger", names)
        self.assertIn("Unavailable Burger", names)

    # --- FOOD-03: Unavailable food retrieve -> Customer 404, Admin 200 ---
    def test_food_03_unavailable_retrieve(self):
        food = self._make_food(name="Hidden", is_available=False)
        url = reverse("food-detail", kwargs={"pk": food.pk})
        # customer -> 404
        self._auth_customer()
        resp = self.client.get(url)
        self.assertEqual(resp.status_code, status.HTTP_404_NOT_FOUND, resp.data)
        # admin -> 200
        self._auth_admin()
        resp = self.client.get(url)
        self.assertEqual(resp.status_code, status.HTTP_200_OK, resp.data)

    # --- FOOD-04: Admin can create a food ---
    def test_food_04_admin_create_food(self):
        self._auth_admin()
        url = reverse("food-list")
        resp = self.client.post(
            url,
            {
                "name": "Cheese Burger",
                "description": "Tasty",
                "image": _make_png(),
                "category": self.category.pk,
                "price": "12.50",
                "is_available": True,
            },
            format="multipart",
        )
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED, resp.data)
        self.assertTrue(FoodItem.objects.filter(name="Cheese Burger").exists())

    # --- FOOD-05: Customer cannot create a food (403) ---
    def test_food_05_customer_create_forbidden(self):
        self._auth_customer()
        url = reverse("food-list")
        resp = self.client.post(
            url,
            {
                "name": "Bad Food",
                "description": "desc",
                "image": _make_png(),
                "category": self.category.pk,
                "price": "10.00",
            },
            format="multipart",
        )
        self.assertEqual(resp.status_code, status.HTTP_403_FORBIDDEN, resp.data)

    # --- FOOD-08/09/10/11: Negative price -> 400 ---
    def test_food_06_negative_price_rejected(self):
        self._auth_admin()
        url = reverse("food-list")
        resp = self.client.post(
            url,
            {
                "name": "Bad Food",
                "description": "desc",
                "image": _make_png(),
                "category": self.category.pk,
                "price": "-5.00",
            },
            format="multipart",
        )
        self.assertEqual(resp.status_code, status.HTTP_400_BAD_REQUEST, resp.data)