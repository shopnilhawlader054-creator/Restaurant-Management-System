# Phase 6 — Customers & Dashboard (Admin)

**Selector**

- `customers_qs()` → `User.objects.filter(role="CUSTOMER")` (+ `orders_count` annotate)
- `dashboard/selectors.py`: `total_foods`, `total_categories`, `total_customers`, `total_orders`, `todays_orders` (`timezone.localdate()` ভিত্তিক), `total_sales` (**শুধু `COMPLETED`** — `Sum(total_amount)`, `Coalesce(..., 0)`), `recent_orders` (শেষ ৫–১০টিটি)

**Serializer / View / URL**

- `CustomerSerializer` (পাসওয়ার্ড/hash **কখনো নয়**)
- `CustomerViewSet` (list, retrieve) — `IsAdminRole`; Admin-এর id দিলে 404
- `DashboardView` — `IsAdminRole`
- `/api/customers/`, `/api/customers/<id>/`, `/api/dashboard/`

**Test**

- CUS-*, DSH-* কেস (Cancelled/Pending Sales-এ নেই; আজকের/গতকালের Order)