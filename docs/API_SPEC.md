# API_SPEC.md — Endpoint & Security Contract

Base URL: `/api/` · Format: JSON (Food create/update-এ `multipart/form-data`)

---

## 1. Global Conventions

**Authentication:** `Authorization: Token <key>`

**Roles:** `Guest` (token নেই) · `Customer` · `Admin`

**Status Codes**

| Code | অর্থ |
|---|---|
| 200 / 201 / 204 | সফল / তৈরি হয়েছে / কনটেন্ট নেই |
| 400 | Validation / business rule ভঙ্গ |
| 401 | Unauthenticated (token নেই/অবৈধ) |
| 403 | Authenticated, কিন্তু role অনুমোদিত নয় |
| 404 | পাওয়া যায়নি, **অথবা অন্যের resource (existence লুকানো)** |

**Error Format**

```json
// Field error
{ "price": ["Price must be greater than 0."], "quantity": ["Ensure this value is greater than or equal to 1."] }

// General error
{ "detail": "Cart is empty." }
```

**Money:** সব টাকা **string** (`"250.00"`) — float নয়।
**Datetime:** ISO-8601 (`2026-12-07T14:30:00+06:00`)।
**List response:** MVP-তে plain array (pagination Phase 2)।

---

## 2. 🚫 Frontend থেকে নেওয়া নিষিদ্ধ ফিল্ড (Server-Controlled)

এই ফিল্ডগুলো request body-তে পাঠালেও **সম্পূর্ণ উপেক্ষা** করা হবে (serializer-এ `read_only` / অনুপস্থিত)। কখনো 200/201 দিয়ে "মেনে নেওয়া" যাবে না।

| ফিল্ড | কোথায় নিষিদ্ধ | সোর্স অফ ট্রুথ |
|---|---|---|
| `role` | Register | সবসময় `CUSTOMER` |
| `price`, `unit_price`, `subtotal`, `total`, `total_amount` | Cart / Order / Payment | `FoodItem.price` (DB) থেকে server হিসাব |
| `amount` (Payment) | Order place | `Order.total_amount` |
| `status` (Order) | Order place (Customer) | সবসময় `PENDING` |
| `status` (Payment) | Order place (Customer) | সবসময় `PENDING` |
| `customer` / `user` / `user_id` | Cart, Order | `request.user` |
| `order_number` | Order place | server generate |
| `food_name` | Order | order-এর সময় `FoodItem.name` snapshot |
| `is_staff`, `is_superuser`, `id`, `date_joined` | Register | server |
| `payment_method` ছাড়া Order place-এর অন্য কিছু | `POST /orders/` | — |

---

## 3. Endpoint Summary

| Method | URL | Role | উদ্দেশ্য |
|---|---|---|---|
| POST | `/register/` | Public | Customer registration |
| POST | `/login/` | Public | Login |
| POST | `/logout/` | Auth | Logout |
| GET | `/me/` | Auth | বর্তমান user |
| GET | `/categories/` | Public | Category list |
| POST | `/categories/` | Admin | Category তৈরি |
| GET | `/categories/:id/` | Public | Category দেখা |
| PUT/PATCH | `/categories/:id/` | Admin | Update |
| DELETE | `/categories/:id/` | Admin | Delete |
| GET | `/foods/` | Public* | Food list |
| POST | `/foods/` | Admin | Food তৈরি |
| GET | `/foods/:id/` | Public* | Food details |
| PUT/PATCH | `/foods/:id/` | Admin | Update / availability |
| DELETE | `/foods/:id/` | Admin | Delete |
| GET/POST | `/tables/` | Admin | List / তৈরি |
| GET/PUT/PATCH/DELETE | `/tables/:id/` | Admin | Details/Update/Status/Delete |
| GET | `/cart/` | Customer | Cart দেখা |
| POST | `/cart/items/` | Customer | Item যোগ |
| PATCH | `/cart/items/:id/` | Customer | Quantity পরিবর্তন |
| DELETE | `/cart/items/:id/` | Customer | Item সরানো |
| GET | `/orders/` | Auth | Customer: নিজের; Admin: সব |
| POST | `/orders/` | Customer | Order place |
| GET | `/orders/:id/` | Owner/Admin | Order details |
| PATCH | `/orders/:id/status/` | Admin | Status পরিবর্তন |
| GET | `/orders/:id/bill/` | Owner/Admin | Bill |
| GET | `/payments/` | Admin | Payment list |
| PATCH | `/payments/:id/` | Admin | Payment status |
| GET | `/customers/` | Admin | Customer list |
| GET | `/customers/:id/` | Admin | Customer details |
| GET | `/dashboard/` | Admin | Stats |

\* `Public*` = Guest/Customer শুধু `is_available=true` দেখবে; Admin token থাকলে সব দেখবে। Public endpoint-এ token পাঠানো হলে সেটি অবশ্যই অথেন্টিকেট হবে (অবৈধ token → 401)।

---

## 4. Authentication

### POST `/register/` — Public

```json
// Request
{ "username": "rahim", "email": "rahim@example.com", "password": "Str0ng!Pass#1",
  "first_name": "Rahim", "last_name": "Uddin" }   // first_name/last_name ঐচ্ছিক
```
```json
// 201
{ "token": "9944b09199c62bcf...", 
  "user": { "id": 7, "username": "rahim", "email": "rahim@example.com",
            "first_name": "Rahim", "last_name": "Uddin", "role": "CUSTOMER" } }
```
**400:** `{"username":["A user with that username already exists."], "email":["..."], "password":["This password is too common."]}`
🚫 `role`, `is_staff`, `is_superuser` উপেক্ষিত।

### POST `/login/` — Public

```json
// Request
{ "username": "rahim", "password": "Str0ng!Pass#1" }
// 200
{ "token": "9944b0...", "user": { "id": 7, "username": "rahim", "role": "CUSTOMER", "email": "...", "first_name": "...", "last_name": "..." } }
// 400
{ "detail": "Invalid username or password." }
```
(ভুল username আর ভুল password-এর message হুবহু একই — user enumeration রোধ।)

### POST `/logout/` — Auth
Request body নেই → `200 {"detail": "Logged out."}`; token DB থেকে মুছে যায়।

### GET `/me/` — Auth
`200 { "id":7, "username":"rahim", "email":"...", "first_name":"...", "last_name":"...", "role":"CUSTOMER" }`

---

## 5. Categories

**Object**
```json
{ "id": 1, "name": "Burger" }
```

| Endpoint | Request | Response |
|---|---|---|
| `GET /categories/` | — | `200 [ {id,name}, ... ]` |
| `POST /categories/` (Admin) | `{ "name": "Pizza" }` | `201 {id,name}` · 400 duplicate: `{"name":["category with this name already exists."]}` |
| `GET /categories/:id/` | — | `200 {id,name}` |
| `PUT/PATCH /categories/:id/` (Admin) | `{ "name": "Pizzas" }` | `200 {id,name}` |
| `DELETE /categories/:id/` (Admin) | — | `204` · Food থাকলে **400** `{"detail":"This category has foods. Remove or reassign them first."}` |

---

## 6. Foods

**Object (Public/Customer)**
```json
{ "id": 3, "name": "Beef Burger", "description": "Juicy beef patty",
  "image": "http://host/media/foods/burger.jpg",
  "category": 1, "category_name": "Burger",
  "price": "250.00", "is_available": true }
```
Admin response-এ অতিরিক্ত `created_at`, `updated_at`।

| Endpoint | Request | Response |
|---|---|---|
| `GET /foods/` | — | `200 [ ... ]` — Guest/Customer: শুধু available · Admin: সব |
| `GET /foods/:id/` | — | `200 {...}` · Unavailable ও non-admin → **404** |
| `POST /foods/` (Admin) | `multipart/form-data`: `name, description, image(file), category(id), price, is_available` | `201 {...}` |
| `PUT /foods/:id/` (Admin) | multipart/JSON, সব ফিল্ড | `200 {...}` |
| `PATCH /foods/:id/` (Admin) | `{ "is_available": false }` (JSON) | `200 {...}` |
| `DELETE /foods/:id/` (Admin) | — | `204` (Order History অটুট) |

**400 উদাহরণ:** `{"price":["Price must be greater than 0."], "image":["Upload a valid image."], "category":["Invalid pk \"99\" - object does not exist."]}`

---

## 7. Tables (Admin only)

**Object**
```json
{ "id": 2, "table_number": 5, "capacity": 4, "status": "AVAILABLE" }
```
`status` ∈ `AVAILABLE | RESERVED | OCCUPIED`

| Endpoint | Request | Response |
|---|---|---|
| `GET /tables/` | — | `200 [ ... ]` |
| `POST /tables/` | `{ "table_number": 5, "capacity": 4, "status": "AVAILABLE" }` (`status` ঐচ্ছিক) | `201 {...}` |
| `GET /tables/:id/` | — | `200 {...}` |
| `PUT /tables/:id/` | সব ফিল্ড | `200 {...}` |
| `PATCH /tables/:id/` | `{ "status": "OCCUPIED" }` | `200 {...}` |
| `DELETE /tables/:id/` | — | `204` |

400: duplicate `table_number`, `capacity < 1`, অবৈধ `status`।

---

## 8. Cart (Customer only)

**Cart Response** (সব Cart endpoint একই ফরম্যাট ফেরত দেয়)
```json
{
  "id": 4,
  "items": [
    { "id": 11,
      "food": { "id": 3, "name": "Beef Burger", "image": "http://host/media/foods/burger.jpg",
                "price": "250.00", "is_available": true },
      "quantity": 2,
      "subtotal": "500.00" }
  ],
  "subtotal": "500.00",
  "total": "500.00",
  "has_unavailable_items": false
}
```
> দাম/subtotal/total সবসময় **বর্তমান `FoodItem.price`** থেকে server-calculated।

### POST `/cart/items/`
```json
// Request  (quantity ঐচ্ছিক, default 1)
{ "food_id": 3, "quantity": 2 }
```
- **201** নতুন item হলে; **200** আগে থেকে থাকলে (quantity যোগ হয়) — body: Cart Response
- **400:** `{"food_id":["Food not available."]}` / `{"quantity":["Ensure this value is greater than or equal to 1."]}` / `{"food_id":["Food does not exist."]}`
- 🚫 `price`, `total`, `user` উপেক্ষিত

### PATCH `/cart/items/:id/`
```json
{ "quantity": 3 }      // → 200 Cart Response
```
400 যদি `quantity < 1`/সংখ্যা নয়। অন্যের item → **404**।

### DELETE `/cart/items/:id/`
→ `200` Cart Response (item ছাড়া)। অন্যের item → **404**।

---

## 9. Orders & Billing

### POST `/orders/` — Customer
```json
// Request — একমাত্র অনুমোদিত ফিল্ড
{ "payment_method": "CASH" }          // CASH | CARD | MOBILE_BANKING
```
```json
// 201 — Order Detail
{
  "id": 21,
  "order_number": "ORD-20261207-483920",
  "customer": { "id": 7, "username": "rahim", "first_name": "Rahim", "last_name": "Uddin", "email": "rahim@example.com" },
  "status": "PENDING",
  "total_amount": "500.00",
  "created_at": "2026-12-07T14:30:00+06:00",
  "items": [
    { "id": 51, "food_id": 3, "food_name": "Beef Burger", "quantity": 2, "unit_price": "250.00", "subtotal": "500.00" }
  ],
  "payment": { "id": 21, "method": "CASH", "status": "PENDING", "amount": "500.00" }
}
```
**400 কেস**
```json
{ "detail": "Cart is empty." }
{ "payment_method": ["\"BKASH\" is not a valid choice."] }
{ "detail": "Some items are no longer available.",
  "unavailable_items": [ { "food_id": 3, "name": "Beef Burger" } ] }
```
ব্যর্থ হলে Cart অপরিবর্তিত, কোনো Order/OrderItem/Payment তৈরি হয় না (transaction rollback)।
🚫 `price`, `total`, `status`, `customer`, `items`, `order_number` উপেক্ষিত।

### GET `/orders/` — Auth
Customer: শুধু নিজের · Admin: সব (নতুন আগে)।
```json
[ { "id": 21, "order_number": "ORD-20261207-483920", "customer_name": "Rahim Uddin",
    "status": "PENDING", "total_amount": "500.00", "items_count": 1,
    "payment_status": "PENDING", "created_at": "2026-12-07T14:30:00+06:00" } ]
```

### GET `/orders/:id/` — Owner/Admin
Order Detail (উপরের ফরম্যাট)। Customer-এর অন্যের Order → **404**।

### PATCH `/orders/:id/status/` — Admin
```json
// Request
{ "status": "CONFIRMED" }   // PENDING|CONFIRMED|PREPARING|READY|COMPLETED|CANCELLED
// 200 → Order Detail
// 400 → {"status":["\"SHIPPED\" is not a valid choice."]}
// Customer → 403
```
Admin যেকোনো valid status-এ যেতে পারবে (কঠোর transition নিয়ম MVP-তে নেই)।

### GET `/orders/:id/bill/` — Owner/Admin
```json
{
  "order_number": "ORD-20261207-483920",
  "date": "2026-12-07T14:30:00+06:00",
  "customer": { "name": "Rahim Uddin", "username": "rahim", "email": "rahim@example.com" },
  "items": [ { "food_name": "Beef Burger", "quantity": 2, "unit_price": "250.00", "subtotal": "500.00" } ],
  "subtotal": "500.00",
  "total": "500.00",
  "payment": { "method": "CASH", "status": "PENDING" },
  "order_status": "PENDING"
}
```
Bill সবসময় **OrderItem snapshot** থেকে তৈরি — বর্তমান Food price থেকে নয়।

---

## 10. Payments (Admin only)

### GET `/payments/`
```json
[ { "id": 21, "order_id": 21, "order_number": "ORD-20261207-483920",
    "customer_name": "Rahim Uddin", "method": "CASH", "status": "PENDING",
    "amount": "500.00", "created_at": "2026-12-07T14:30:00+06:00" } ]
```

### PATCH `/payments/:id/`
```json
// Request — শুধু status লিখনযোগ্য
{ "status": "PAID" }          // PENDING | PAID
// 200 → Payment object   ·   400 অবৈধ মান
```
🚫 `method`, `amount`, `order` পরিবর্তন করা যাবে না (উপেক্ষিত)।

---

## 11. Customers (Admin only)

### GET `/customers/` · GET `/customers/:id/`
```json
{ "id": 7, "username": "rahim", "email": "rahim@example.com",
  "first_name": "Rahim", "last_name": "Uddin",
  "date_joined": "2026-11-20T10:00:00+06:00", "orders_count": 4 }
```
- শুধু `role = CUSTOMER`; Admin-এর ID দিলে 404
- ❌ `password`, `token`, `is_superuser` কখনো response-এ নয়

---

## 12. Dashboard (Admin only)

### GET `/dashboard/`
```json
{
  "total_foods": 24,
  "total_categories": 6,
  "total_customers": 58,
  "total_orders": 312,
  "todays_orders": 9,
  "total_sales": "84250.00",
  "recent_orders": [
    { "id": 21, "order_number": "ORD-20261207-483920", "customer_name": "Rahim Uddin",
      "status": "PENDING", "total_amount": "500.00", "created_at": "2026-12-07T14:30:00+06:00" }
  ]
}
```
- `total_sales` = শুধু `COMPLETED` Order-এর `total_amount`-এর যোগফল (Cancelled/Pending ইত্যাদি বাদ); Order না থাকলে `"0.00"`
- `todays_orders` = `Asia/Dhaka` টাইমজোন অনুযায়ী আজকের তারিখ

---

## 13. Permission Matrix (সংক্ষেপে)

| Endpoint গ্রুপ | Guest | Customer | Admin |
|---|---|---|---|
| register/login | ✓ | ✓ | ✓ |
| logout, me | 401 | ✓ | ✓ |
| categories GET | ✓ | ✓ | ✓ |
| categories write | 401 | 403 | ✓ |
| foods GET (available) | ✓ | ✓ | ✓ (সব) |
| foods write | 401 | 403 | ✓ |
| tables | 401 | 403 | ✓ |
| cart | 401 | ✓ | 403 |
| POST orders | 401 | ✓ | 403 |
| GET orders / detail / bill | 401 | নিজের (অন্যের → 404) | সব |
| PATCH order status | 401 | 403 | ✓ |
| payments | 401 | 403 | ✓ |
| customers, dashboard | 401 | 403 | ✓ |