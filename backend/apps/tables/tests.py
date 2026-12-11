from django.urls import reverse
from rest_framework.test import APITestCase, APIClient
from rest_framework import status
from django.contrib.auth import get_user_model
from apps.tables.models import RestaurantTable


User = get_user_model()


class TableAPITests(APITestCase):
    """TBL-* test cases."""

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

    # --- TBL-01: Admin creates a table ---
    def test_tbl_01_admin_create_table(self):
        self._auth_admin()
        url = reverse("table-list")
        resp = self.client.post(
            url,
            {"table_number": 1, "capacity": 4, "status": "AVAILABLE"},
            format="json",
        )
        self.assertEqual(resp.status_code, status.HTTP_201_CREATED, resp.data)
        self.assertTrue(RestaurantTable.objects.filter(table_number=1).exists())

    # --- TBL-02: Customer cannot create a table (403) ---
    def test_tbl_02_customer_create_forbidden(self):
        self._auth_customer()
        url = reverse("table-list")
        resp = self.client.post(
            url, {"table_number": 1, "capacity": 4}, format="json"
        )
        self.assertEqual(resp.status_code, status.HTTP_403_FORBIDDEN, resp.data)

    # --- TBL-03: List tables ---
    def test_tbl_03_list_tables(self):
        RestaurantTable.objects.create(table_number=1, capacity=4)
        RestaurantTable.objects.create(table_number=2, capacity=2)
        self._auth_admin()
        url = reverse("table-list")
        resp = self.client.get(url)
        self.assertEqual(resp.status_code, status.HTTP_200_OK, resp.data)
        self.assertEqual(len(resp.data["results"]), 2)

    # --- TBL-04: Patch status ---
    def test_tbl_04_patch_status(self):
        self._auth_admin()
        table = RestaurantTable.objects.create(
            table_number=1, capacity=4, status="AVAILABLE"
        )
        url = reverse("table-detail", kwargs={"pk": table.pk})
        resp = self.client.patch(url, {"status": "OCCUPIED"}, format="json")
        self.assertEqual(resp.status_code, status.HTTP_200_OK, resp.data)
        table.refresh_from_db()
        self.assertEqual(table.status, "OCCUPIED")

    # --- TBL-05: Capacity < 1 -> 400 ---
    def test_tbl_05_capacity_less_than_one(self):
        self._auth_admin()
        url = reverse("table-list")
        resp = self.client.post(
            url, {"table_number": 1, "capacity": 0}, format="json"
        )
        self.assertEqual(resp.status_code, status.HTTP_400_BAD_REQUEST, resp.data)

    # --- TBL-06: Duplicate table_number -> 400 ---
    def test_tbl_06_duplicate_table_number(self):
        self._auth_admin()
        RestaurantTable.objects.create(table_number=1, capacity=4)
        url = reverse("table-list")
        resp = self.client.post(
            url, {"table_number": 1, "capacity": 4}, format="json"
        )
        self.assertEqual(resp.status_code, status.HTTP_400_BAD_REQUEST, resp.data)

    # --- TBL-07: Invalid status -> 400 ---
    def test_tbl_07_invalid_status(self):
        self._auth_admin()
        url = reverse("table-list")
        resp = self.client.post(
            url, {"table_number": 1, "capacity": 4, "status": "INVALID"}, format="json"
        )
        self.assertEqual(resp.status_code, status.HTTP_400_BAD_REQUEST, resp.data)