# TASKS.md — Development Roadmap (Restaurant Management System, MVP)

> Stack: Python, Django, DRF, Token Auth, SQLite/PostgreSQL, Pillow (ImageField)
> প্রতিটি Phase শেষে নিজের টেস্ট পাস না হলে পরের Phase-এ যাবে না।
> প্রতিটি Phase-এর ক্রম: **Model → Service → Serializer → View/Permission → URL → Test**

---

## 0. Reference: on_delete ও Constraint ম্যাপ

### 0.1 on_delete সিদ্ধান্ত

| Relation | on_delete | কারণ |
|---|---|---|
| `FoodItem.category → Category` | **PROTECT** | Food আছে এমন Category delete করা যাবে না (PRD 7.1) |
| `Cart.user → User` (OneToOne) | **CASCADE** | User গেলে Cart অর্থহীন |
| `CartItem.cart → Cart` | **CASCADE** | Cart গেলে Item যাবে |
| `CartItem.food → FoodItem` | **CASCADE** | Food delete হলে Cart থেকে সরে যাবে |
| `Order.customer → User` | **PROTECT** | Order History/Sales হারানো যাবে না |
| `OrderItem.order → Order` | **CASCADE** | Order-এর অংশ |
| `OrderItem.food → FoodItem` | **SET_NULL** (`null=True`) | Food delete হলেও History অটুট (`food_name`, `unit_price` snapshot) |
| `Payment.order → Order` (OneToOne) | **CASCADE** | Order-এর অংশ (PRD-তে স্পষ্ট নেই; MVP-তে Order delete API নেই) |

### 0.2 DB-level Constraint

| Model | Constraint | নোট |
|---|---|---|
| Category | `name` unique | (ঐচ্ছিক) `UniqueConstraint(Lower("name"))` — case-insensitive duplicate আটকাতে |
| FoodItem | `CheckConstraint(price > 0)` | Decimal(10,2) |
| RestaurantTable | `table_number` unique; `CheckConstraint(capacity >= 1)` | |
| CartItem | `UniqueConstraint(cart, food)` (= `unique_together`); `CheckConstraint(quantity >= 1)` | `PositiveIntegerField` 0 গ্রহণ করে, তাই Check আবশ্যক |
| Order | `order_number` unique; `CheckConstraint(total_amount >= 0)`; index: `status`, `created_at` | |
| OrderItem | `CheckConstraint(quantity >= 1)`; `CheckConstraint(unit_price > 0)` | `subtotal == unit_price*quantity` Service-এ enforce + টেস্ট (DB Check ঐচ্ছিক, SQLite-এ Decimal তুলনা ঝামেলা করে) |
| Payment | `order` OneToOne; `CheckConstraint(amount >= 0)` | |
| User | `email` unique (override), `role` choices | AbstractUser-এ email unique নয় |

> Django ≥ 5.1: `CheckConstraint(condition=Q(...), name=...)`; পুরোনো ভার্সনে `check=Q(...)`।
> Model-level validator (`MinValueValidator`) ও DB constraint — **দুটোই** রাখো।
> টাকার জন্য সবসময় `Decimal` (কখনো `float` নয়)। `quantize(Decimal("0.01"))` ব্যবহার করো।

### 0.3 প্রস্তাবিত প্রজেক্ট স্ট্রাকচার

```
config/            # settings, urls
accounts/          # User, auth views, permissions.py
catalog/           # Category, FoodItem
tables/            # RestaurantTable
cart/              # Cart, CartItem, services.py
orders/            # Order, OrderItem, Payment, services.py
dashboard/         # selectors.py (stats), view
core/              # exceptions.py (error format), permissions.py
docs/              # TASKS.md, API_SPEC.md, TEST_CASES.md
```

### 0.4 Permission Classes (core/permissions.py)

- [x] `IsAdminRole` → `request.user.is_authenticated and request.user.role == "ADMIN"`
- [ ] `IsCustomerRole` → authenticated এবং `role == "CUSTOMER"`
- [ ] `IsAdminOrReadOnly` → SAFE method সবার জন্য, write শুধু Admin
- [ ] `IsOwnerOrAdmin` (object-level; তবে Customer-এর জন্য **queryset filter** মূল প্রতিরক্ষা — যাতে 404 আসে, 403 নয়)

---

## Phase 0 — Project Setup

- [ ] venv তৈরি; `pip install django djangorestframework pillow django-cors-headers python-dotenv` (+ `psycopg[binary]` যদি PostgreSQL)
- [ ] `requirements.txt` ফ্রিজ
- [ ] `django-admin startproject config .` এবং apps তৈরি: `accounts catalog tables cart orders dashboard core`
- [ ] `.env` + `.env.example` তৈরি (`SECRET_KEY`, `DEBUG`, `ALLOWED_HOSTS`, `DB_*`, `CORS_ALLOWED_ORIGINS`); `.env`, `db.sqlite3`, `media/` → `.gitignore`
- [ ] `settings.py`: env থেকে config লোড; `TIME_ZONE = "Asia/Dhaka"`, `USE_TZ = True`
- [ ] `AUTH_USER_MODEL = "accounts.User"` — **প্রথম `migrate`-এর আগেই** সেট করো
- [ ] `MEDIA_URL`, `MEDIA_ROOT` সেট; `urls.py`-এ DEBUG-এ media serve
- [ ] `REST_FRAMEWORK`: `DEFAULT_AUTHENTICATION_CLASSES = [TokenAuthentication]`, `DEFAULT_PERMISSION_CLASSES = [IsAuthenticated]` (public endpoint-এ explicitly `AllowAny`), `EXCEPTION_HANDLER = "core.exceptions.custom_handler"`
- [ ] `rest_framework.authtoken` ও `corsheaders` INSTALLED_APPS-এ
- [ ] `core/exceptions.py`: সব error-কে `{field: [msgs]}` অথবা `{"detail": "..."}` ফরম্যাটে আনো (`non_field_errors` → `detail`); `ProtectedError` → 400 `detail`
- [ ] Git init + প্রথম commit

**Done when:** `runserver` চলে, `.env` গিট-এ নেই।

---

## Phase 1 — User, Roles & Auth (প্রথমে, কারণ Custom User migration সবার আগে)

**Model**
- [x ] `User(AbstractUser)`: `role` (`ADMIN`/`CUSTOMER`, default `CUSTOMER`), `email` unique
- [ x] Custom `UserManager.create_superuser` → `role = ADMIN` সেট করবে (নইলে `createsuperuser` করা Admin API-তে 403 পাবে!)
- [x ] `makemigrations` / `migrate`

**Service**
- [x] `accounts/services.py`: `register_customer(data)` → সবসময় `role=CUSTOMER`

**Serializer**
- [x] `RegisterSerializer`: `username, email, password` (+ ঐচ্ছিক `first_name, last_name`); `password` write_only; `validate_password` (Django validators); `role` ফিল্ড **নেই**; `create_user()` দিয়ে hash
- [x] `LoginSerializer`: `username, password` → `authenticate()`
- [x] `UserSerializer` (read-only): `id, username, email, first_name, last_name, role`

**View/Permission**
- [x] `RegisterView` (AllowAny) → 201 + `{token, user}` অথবা শুধু `user` (API_SPEC অনুযায়ী)
- [x] `LoginView` (AllowAny) → `Token.get_or_create` → `{token, user}`
- [x] `LogoutView` (IsAuthenticated) → token delete
- [x] `MeView` (IsAuthenticated)

**URL**
- [x] `/api/register/`, `/api/login/`, `/api/logout/`, `/api/me/`

**Test**
- [x] TEST_CASES.md-এর AUTH-* কেস অটোমেট করো (বিশেষ করে role injection, duplicate username/email, weak password, logout-এর পর token অকার্যকর)

---

## Phase 2 — Catalog: Category & Food

**Model**
- [x] `Category(name unique)`
- [x] `FoodItem(name, description, image, category FK PROTECT, price Decimal(10,2), is_available=True, created_at, updated_at)` + `CheckConstraint(price > 0)`
- [x] `makemigrations` / `migrate`

**Service / Selector**
- [x] `apps/foods/selectors.py`: `foods_visible_to(user)` → Admin: সব; Guest/Customer: `is_available=True`
- [x] Category delete-এ `ProtectedError` ধরে পরিষ্কার 400 message ("আগে এই Category-র Food সরান/বদলান")

**Serializer**
- [x] `CategorySerializer` (unique validation → 400)
- [x] `FoodSerializer`: read → `category` (id) + `category_name`; write → `category` (PK); `price` > 0 validator; image validation (ফাইল টাইপ/সাইজ লিমিট)
- [x] Public ও Admin-এর জন্য একই serializer চললো (`created_at/updated_at` সবার জন্য দৃশ্যমান — ঐচ্ছিক ফিচার কেটে ফেলা হয়েছে)

**View/Permission**
- [x] `CategoryViewSet` — `list/retrieve`: AllowAny; `create/update/destroy`: `IsAdminRole`
- [x] `FoodViewSet` — `get_queryset()` → `foods_visible_to(request.user)`; write: `IsAdminRole`; `MultiPartParser` + `JSONParser` (image upload ও `PATCH is_available`)
- [x] Public endpoint-এ `AllowAny` রেখে আছে (যাতে Admin token পেলে Admin-view পায়)

**URL**
- [x] `DefaultRouter` → `/api/categories/`, `/api/foods/`

**Test**
- [x] CAT-*, FOOD-* কেস (Unavailable food → Guest/Customer 404, Admin 200; PROTECT delete; negative price)

---

## Phase 3 — Restaurant Table (Admin, standalone)

**Model**
- [x] `RestaurantTable(table_number unique, capacity, status choices AVAILABLE/RESERVED/OCCUPIED default AVAILABLE)` + `CheckConstraint(capacity >= 1)`

**Serializer**
- [x] `TableSerializer`: `capacity >= 1`, `status` choices validation

**View/Permission**
- [x] `TableViewSet` — সব action `IsAdminRole`; `PATCH` দিয়ে status পরিবর্তন

**URL / Test**
- [x] `/api/tables/`; TBL-* কেস

---

## Phase 4 — Cart

**Model**
- [x] `Cart(user OneToOne CASCADE, updated_at)`
- [x] `CartItem(cart CASCADE, food CASCADE, quantity)` + `UniqueConstraint(cart, food)` + `CheckConstraint(quantity >= 1)`

**Service (cart/services.py)**
- [x] `get_or_create_cart(user)`
- [x] `add_item(user, food_id, quantity)` → food `is_available` না হলে 400; আগে থেকে থাকলে **quantity যোগ** (নতুন row নয়); `F()`/`select_for_update` দিয়ে race এড়াও
- [x] `update_quantity(user, item_id, quantity)` → `quantity >= 1`
- [x] `remove_item(user, item_id)`
- [x] `calculate_totals(cart)` → প্রতিটি `item.food.price * quantity` (**DB-র বর্তমান price**) → `subtotal`, `total`

**Serializer**
- [x] `CartItemAddSerializer`: শুধু `food_id`, `quantity` (`min_value=1`, integer)। অন্য কোনো ফিল্ড (`price`, `total`, `user`) **ignore**
- [x] `CartItemUpdateSerializer`: শুধু `quantity`
- [x] `CartSerializer` (read-only): items (food summary + `subtotal`), `subtotal`, `total`, `has_unavailable_items`

**View/Permission**
- [x] `CartView` (GET), `CartItemCreateView` (POST), `CartItemDetailView` (PATCH, DELETE) — সব `IsCustomerRole`
- [x] Item lookup সবসময় `cart__user=request.user` দিয়ে (অন্যের item → 404)

**URL / Test**
- [x] `/api/cart/`, `/api/cart/items/`, `/api/cart/items/<id>/`; CART-* কেস

---

## Phase 5 — Order, OrderItem, Payment & Bill (মূল Vertical Slice)

**Model**
- [ ] `Order(order_number unique, customer PROTECT, total_amount, status default PENDING, created_at)` + indexes
- [ ] `OrderItem(order CASCADE, food SET_NULL null, food_name, quantity, unit_price, subtotal)` + Check constraints
- [ ] `Payment(order OneToOne CASCADE, method, status default PENDING, amount, created_at, updated_at)`

**Service (orders/services.py)**
- [ ] `generate_order_number()` → যেমন `ORD-YYYYMMDD-XXXXXX` (random/sequence; unique collision-এ retry)
- [ ] `place_order(user, payment_method)` — `@transaction.atomic`:
  - [ ] Cart + items lock (`select_for_update`) / `select_related("food")`
  - [ ] Cart খালি → 400 `"Cart is empty"`
  - [ ] কোনো food `is_available=False` → 400 + unavailable item-এর তালিকা; Cart অপরিবর্তিত
  - [ ] Order তৈরি (PENDING) → প্রতিটি CartItem থেকে `OrderItem` (`food_name`, `unit_price = food.price` **DB থেকে**, `subtotal`)
  - [ ] `total_amount = sum(subtotal)` (Backend-calculated)
  - [ ] `Payment(method, status=PENDING, amount=total_amount)`
  - [ ] Cart items delete
- [ ] `update_status(order, status)` — valid choice যাচাই (MVP-তে যেকোনো valid status-এ transition অনুমোদিত)
- [ ] `update_payment_status(payment, status)` — `PENDING`/`PAID`
- [ ] `build_bill(order)` → bill dict

**Serializer**
- [ ] `PlaceOrderSerializer`: শুধু `payment_method` (choices)। Body-র `price/total/status/customer` সব ignore
- [ ] `OrderListSerializer`, `OrderDetailSerializer` (items + payment, সব read-only)
- [ ] `OrderStatusSerializer`: শুধু `status` (choices)
- [ ] `PaymentSerializer` (read), `PaymentStatusSerializer` (শুধু `status`)
- [ ] `BillSerializer` (read-only)

**View/Permission**
- [ ] `OrderViewSet`: `get_queryset()` → Admin: `all()`; Customer: `filter(customer=request.user)` (BR-4/5, অন্যের ID → 404)
- [ ] `create` → `IsCustomerRole`; `list/retrieve` → `IsAuthenticated`
- [ ] `PATCH /orders/<id>/status/` → `IsAdminRole`
- [ ] `GET /orders/<id>/bill/` → একই queryset (Owner/Admin)
- [ ] `PaymentViewSet` (list, partial_update) → `IsAdminRole`
- [ ] `select_related/prefetch_related` দিয়ে N+1 এড়াও

**URL / Test**
- [ ] `/api/orders/`, `/api/orders/<id>/`, `/api/orders/<id>/status/`, `/api/orders/<id>/bill/`, `/api/payments/`, `/api/payments/<id>/`
- [ ] ORD-*, STS-*, PAY-* কেস; **rollback টেস্ট** (মাঝপথে exception মক করে নিশ্চিত করো কোনো আংশিক Order/OrderItem/Payment নেই)

---

## Phase 6 — Customers & Dashboard (Admin)

**Selector**
- [ ] `customers_qs()` → `User.objects.filter(role="CUSTOMER")` (+ `orders_count` annotate)
- [ ] `dashboard/selectors.py`: `total_foods`, `total_categories`, `total_customers`, `total_orders`, `todays_orders` (`timezone.localdate()` ভিত্তিক), `total_sales` (**শুধু `COMPLETED`** — `Sum(total_amount)`, `Coalesce(..., 0)`), `recent_orders` (শেষ ৫–১০টি)

**Serializer / View / URL**
- [ ] `CustomerSerializer` (পাসওয়ার্ড/hash **কখনো নয়**)
- [ ] `CustomerViewSet` (list, retrieve) — `IsAdminRole`; Admin-এর id দিলে 404
- [ ] `DashboardView` — `IsAdminRole`
- [ ] `/api/customers/`, `/api/customers/<id>/`, `/api/dashboard/`

**Test**
- [ ] CUS-*, DSH-* কেস (Cancelled/Pending Sales-এ নেই; আজকের/গতকালের Order)

---

## Phase 7 — Hardening, Seed Data & Delivery

- [ ] পুরো Permission Matrix (PRD 2.2) অটোমেটেড টেস্ট: প্রতিটি endpoint × (Guest/Customer/Admin)
- [ ] Response-এ `password`, `token` (login বাদে), অন্যের তথ্য leak হচ্ছে কিনা পরীক্ষা
- [ ] সব error ফরম্যাট `{field:[..]}` / `{detail}` যাচাই (500 HTML পেজ নয়)
- [ ] `DEBUG=False`-এ চালিয়ে দেখো
- [ ] Seed command: 1 admin, 2 customer, ৩–৪ category, ~১০ food, ৫ table
- [ ] `README.md` (setup, `.env`, migrate, createsuperuser, run, test)
- [ ] Postman/Thunder collection export
- [ ] অর্থবহ commit history; `.env`/secret গিটে নেই—শেষবার যাচাই
- [ ] Screenshots + Demo

---

## Definition of Done (প্রতিটি Phase)

- [ ] Migration আছে ও clean DB-তে চলে
- [ ] Permission **backend**-এ enforce করা (frontend-এর উপর নির্ভর নয়)
- [ ] ওই Phase-এর TEST_CASES পাস
- [ ] Client থেকে `price/total/role/status/customer` নেওয়া হচ্ছে না