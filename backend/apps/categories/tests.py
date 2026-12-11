from django.urls import reverse
from rest_framework.test import APITestCase, APIClient
from rest_framework import status
from django.contrib.auth import get_user_model
from apps.categories.models import Category


User = get_user_model()


class CategoryAPITests(APITestCase):
    """CAT-* test cases for Category CRUD."""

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

    def _auth_admin(self):
        self.client.force_authenticate(user=self.admin)

    def _auth_customer(self):
        self.client.force_authenticate(user=self.customer)

    # --- CAT-01: Admin can create a category ---
    def test_cat_01_admin_create_category(self):
        self._auth_admin()
        url = reverse("category-list")
        resp = self.client.post(url, {"name": "Burger"}, format="json")
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED, resp.data)
        self.assertTrue(Category.objects.filter(name="Burger").exists())

    # --- CAT-02: Customer cannot create a category (403) ---
    def test_cat_02_customer_create_forbidden(self):
        self._auth_customer()
        url = reverse("category-list")
        resp = self.client.post(url, {"name": "Pizza"}, format="json")
        self.assertEqual(resp.status_code, status.HTTP_403_FORBIDDEN, resp.data)

    # --- CAT-03: Guest can list categories (AllowAny) ---
    def test_cat_03_guest_list_categories(self):
        Category.objects.create(name="Pizza")
        url = reverse("category-list")
        resp = self.client.get(url)
        self.assertEqual(resp.status_code, status.HTTP_200_OK, resp.data)

    # --- CAT-04: Duplicate category name (case-insensitive) -> 400 ---
    def test_cat_04_duplicate_category_case_insensitive(self):
        self._auth_admin()
        Category.objects.create(name="Pizza")
        url = reverse("category-list")
        resp = self.client.post(url, {"name": "pizza"}, format="json")
        self.assertEqual(resp.status_code, status.HTTP_400_BAD_REQUEST, resp.data)

    # --- CAT-05: Empty / whitespace / >100 chars name -> 400 ---
    def test_cat_05_invalid_names(self):
        self._auth_admin()
        url = reverse("category-list")
        for name in ["", "   ", "A" * 101]:
            resp = self.client.post(url, {"name": name}, format="json")
            self.assertEqual(
                resp.status_code,
                status.HTTP_400_BAD_REQUEST,
                f"name={name!r}: {resp.data}",
            )

    # --- CAT-06: Delete category with foods -> ProtectedError -> 400 ---
    def test_cat_06_delete_category_with_foods_protected(self):
        self._auth_admin()
        from apps.foods.models import FoodItem

        cat = Category.objects.create(name="Pizza")
        FoodItem.objects.create(
            name="Pepperoni",
            description="Tasty",
            image="foods/test.jpg",
            category=cat,
            price="10.00",
        )
        url = reverse("category-detail", kwargs={"pk": cat.pk})
        resp = self.client.delete(url)
        self.assertEqual(resp.status_code, status.HTTP_400_BAD_REQUEST, resp.data)
        self.assertTrue(Category.objects.filter(pk=cat.pk).exists())