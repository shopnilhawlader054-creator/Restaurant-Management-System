# TEST_CASES.md — Edge Case & Security Checklist

**Legend:** ✅ Positive · ❌ Negative · 🔒 Security
**Roles:** G = Guest · C = Customer · A = Admin
প্রতিটি কেসের পাশে চেকবক্স রাখা হয়েছে; অটোমেটেড টেস্ট লিখে টিক দাও।

---

## 1. Authentication (AUTH)

| ✔ | ID | Type | Scenario | Expected |
|---|---|---|---|---|
| [ ] | AUTH-01 | ✅ | সঠিক username/email/password দিয়ে register | 201; `role=CUSTOMER`; token ফেরত |
| [ ] | AUTH-02 | 🔒 | Register body-তে `"role":"ADMIN"` / `is_staff:true` / `is_superuser:true` | Customer-ই তৈরি হয়; ফিল্ডগুলো উপেক্ষিত |
| [ ] | AUTH-03 | ❌ | Duplicate username | 400 `{"username":[...]}` |
| [ ] | AUTH-04 | ❌ | Duplicate email (বড়/ছোট হাতের অক্ষর ভিন্ন হলেও) | 400 `{"email":[...]}` |
| [ ] | AUTH-05 | ❌ | দুর্বল password (`123456`, `password`, ছোট) | 400 `{"password":[...]}` |
| [ ] | AUTH-06 | ❌ | Required ফিল্ড (username/email/password) বাদ / ফাঁকা | 400 field-wise error |
| [ ] | AUTH-07 | ❌ | অবৈধ email ফরম্যাট | 400 |
| [ ] | AUTH-08 | 🔒 | DB-তে password hashed (`pbkdf2_`/`argon2`), plain নয় | ✓ |
| [ ] | AUTH-09 | 🔒 | কোনো response-এ `password` ফিল্ড নেই | ✓ |
| [ ] | AUTH-10 | ✅ | সঠিক credentials দিয়ে login | 200; `token` + `user.role` |
| [ ] | AUTH-11 | ❌ | ভুল password | 400, generic message |
| [ ] | AUTH-12 | 🔒 | অস্তিত্বহীন username vs ভুল password | **হুবহু একই** message/status (enumeration রোধ) |
| [ ] | AUTH-13 | ✅ | Logout | 200; token DB থেকে মুছে যায় |
| [ ] | AUTH-14 | 🔒 | Logout-এর পর পুরোনো token দিয়ে `/me/` | 401 |
| [ ] | AUTH-15 | 🔒 | অবৈধ/বানানো token header | 401 |
| [ ] | AUTH-16 | 🔒 | `Authorization` header ছাড়া `/me/` | 401 |
| [ ] | AUTH-17 | ✅ | `createsuperuser` দিয়ে বানানো user-এর `role == ADMIN` এবং Admin API-তে 200 | ✓ |
| [ ] | AUTH-18 | ✅ | `/me/` সঠিক user ও role ফেরত দেয় | 200 |

---

## 2. Category (CAT)

| ✔ | ID | Type | Scenario | Expected |
|---|---|---|---|---|
| [ ] | CAT-01 | ✅ | G/C/A category list দেখে | 200 |
| [ ] | CAT-02 | ✅ | A category তৈরি | 201 |
| [ ] | CAT-03 | ✅ | A update / delete (Food ছাড়া) | 200 / 204 |
| [ ] | CAT-04 | ❌ | Duplicate name (`Pizza` / `pizza`) | 400 |
| [ ] | CAT-05 | ❌ | ফাঁকা বা শুধু space name; ১০০ অক্ষরের বেশি | 400 |
| [ ] | CAT-06 | ❌ | Food আছে এমন Category delete | 400 পরিষ্কার message (500 নয়); Category ও Food অক্ষত |
| [ ] | CAT-07 | ❌ | অস্তিত্বহীন ID | 404 |
| [ ] | CAT-08 | 🔒 | G category create/update/delete | 401 |
| [ ] | CAT-09 | 🔒 | C category create/update/delete | 403 |

---

## 3. Food / Menu (FOOD)

| ✔ | ID | Type | Scenario | Expected |
|---|---|---|---|---|
| [ ] | FOOD-01 | ✅ | A image সহ Food তৈরি (multipart) | 201; image URL আছে |
| [ ] | FOOD-02 | ✅ | G/C list-এ শুধু available food | Unavailable নেই |
| [ ] | FOOD-03 | ✅ | A list-এ available + unavailable দুটোই | ✓ |
| [ ] | FOOD-04 | ✅ | A `PATCH {"is_available": false}` | 200; পরে C-এর list থেকে উধাও |
| [ ] | FOOD-05 | ✅ | C available food-এর details (দামসহ) | 200 |
| [ ] | FOOD-06 | ❌ | C/G unavailable food-এর details URL সরাসরি | **404** |
| [ ] | FOOD-07 | ✅ | A unavailable food-এর details | 200 |
| [ ] | FOOD-08 | ❌ | price = 0 | 400 |
| [ ] | FOOD-09 | ❌ | price নেগেটিভ (`-10`) | 400 |
| [ ] | FOOD-10 | ❌ | price নন-নিউমেরিক (`"abc"`) | 400 |
| [ ] | FOOD-11 | ❌ | price-এ দশমিকের পর ২-এর বেশি ঘর / ১০ ডিজিটের বেশি | 400 |
| [ ] | FOOD-12 | ❌ | name ফাঁকা | 400 |
| [ ] | FOOD-13 | ❌ | অস্তিত্বহীন `category` ID | 400 |
| [ ] | FOOD-14 | ❌ | image হিসেবে `.txt`/`.exe`/নকল ফাইল | 400 |
| [ ] | FOOD-15 | ❌ | অতিরিক্ত বড় image (সাইজ লিমিট সেট করলে) | 400 |
| [ ] | FOOD-16 | ✅ | Food delete; পুরোনো Order-এ `food=NULL`, `food_name`/`unit_price` অক্ষত | ✓ |
| [ ] | FOOD-17 | ✅ | Food-এর price বদলালে পুরোনো Order-এর unit_price/total অপরিবর্তিত | ✓ |
| [ ] | FOOD-18 | 🔒 | G food create/update/delete | 401 |
| [ ] | FOOD-19 | 🔒 | C food create/update/delete/availability toggle | 403 |
| [ ] | FOOD-20 | 🔒 | C-এর token দিয়ে `?is_available=false` বা অনুরূপ query-param দিয়ে unavailable বের করার চেষ্টা | কিছুই বের হয় না |

---

## 4. Table (TBL)

| ✔ | ID | Type | Scenario | Expected |
|---|---|---|---|---|
| [ ] | TBL-01 | ✅ | A table তৈরি (default status AVAILABLE) | 201 |
| [ ] | TBL-02 | ✅ | A list / details / update / delete | সফল |
| [ ] | TBL-03 | ✅ | A `PATCH {"status":"OCCUPIED"}` | 200 |
| [ ] | TBL-04 | ❌ | Duplicate `table_number` | 400 |
| [ ] | TBL-05 | ❌ | capacity = 0 / নেগেটিভ | 400 |
| [ ] | TBL-06 | ❌ | table_number = 0 / নেগেটিভ / নন-ইন্টিজার | 400 |
| [ ] | TBL-07 | ❌ | অবৈধ status (`BROKEN`) | 400 |
| [ ] | TBL-08 | 🔒 | G যেকোনো table endpoint | 401 |
| [ ] | TBL-09 | 🔒 | C যেকোনো table endpoint | 403 |

---

## 5. Cart (CART)

| ✔ | ID | Type | Scenario | Expected |
|---|---|---|---|---|
| [ ] | CART-01 | ✅ | C available food যোগ (quantity 2) | 201; subtotal/total সঠিক |
| [ ] | CART-02 | ✅ | quantity না দিলে default 1 | ✓ |
| [ ] | CART-03 | ✅ | একই food আবার যোগ → নতুন row নয়, quantity বাড়ে | 200; row সংখ্যা অপরিবর্তিত |
| [ ] | CART-04 | ✅ | Quantity update (PATCH) | 200; total পুনর্হিসাব |
| [ ] | CART-05 | ✅ | Item remove | 200; total কমে |
| [ ] | CART-06 | ✅ | একাধিক food-এর total = Σ(price × qty) | সঠিক (Decimal নির্ভুল, যেমন `0.1+0.2`) |
| [ ] | CART-07 | ✅ | Food-এর দাম বদলালে Cart-এ নতুন দাম দেখায় | ✓ |
| [ ] | CART-08 | ❌ | Unavailable food যোগ | 400 |
| [ ] | CART-09 | ❌ | অস্তিত্বহীন `food_id` | 400/404 |
| [ ] | CART-10 | ❌ | quantity = 0 | 400 |
| [ ] | CART-11 | ❌ | quantity নেগেটিভ | 400 |
| [ ] | CART-12 | ❌ | quantity `"abc"` / `1.5` / null | 400 |
| [ ] | CART-13 | ❌ | PATCH quantity = 0 (remove-এর বিকল্প হিসেবে নয়) | 400 |
| [ ] | CART-14 | ❌ | অতি বড় quantity (যেমন `10^9`) — সর্বোচ্চ সীমা সেট করলে | 400 |
| [ ] | CART-15 | 🔒 | Body-তে `"price": 1` বা `"total": 1` পাঠানো | উপেক্ষিত; দাম DB থেকে |
| [ ] | CART-16 | 🔒 | Body-তে `"user": <অন্য user>` | উপেক্ষিত; নিজের Cart-এই যোগ |
| [ ] | CART-17 | 🔒 | অন্য Customer-এর CartItem ID-তে PATCH/DELETE | **404**; অন্যের Cart অপরিবর্তিত |
| [ ] | CART-18 | 🔒 | G cart endpoints | 401 |
| [ ] | CART-19 | 🔒 | A cart endpoints | 403 |
| [ ] | CART-20 | ✅ | Unavailable হয়ে যাওয়া item Cart-এ থাকলে `has_unavailable_items = true` | ✓ |
| [ ] | CART-21 | ❌ | একই সময়ে দুটি add (concurrent) → duplicate row বা IntegrityError নয় | ✓ (unique constraint + atomic) |

---

## 6. Order Placement (ORD)

| ✔ | ID | Type | Scenario | Expected |
|---|---|---|---|---|
| [ ] | ORD-01 | ✅ | C valid Cart দিয়ে Order place (CASH) | 201; status `PENDING`; unique `order_number` |
| [ ] | ORD-02 | ✅ | `total_amount` = Σ(OrderItem.subtotal) = Σ(unit_price × qty) | ✓ |
| [ ] | ORD-03 | ✅ | `OrderItem.unit_price/food_name` = place-এর সময়ের Food তথ্য | ✓ |
| [ ] | ORD-04 | ✅ | Order-এর পর Cart খালি | ✓ |
| [ ] | ORD-05 | ✅ | Payment record তৈরি: `status=PENDING`, `amount=total_amount`, সঠিক `method` | ✓ |
| [ ] | ORD-06 | ✅ | তিনটি Payment Method-ই (CASH/CARD/MOBILE_BANKING) কাজ করে | ✓ |
| [ ] | ORD-07 | ❌ | খালি Cart | 400 `"Cart is empty."` |
| [ ] | ORD-08 | ❌ | Cart-এ থাকা food Admin unavailable করেছে | 400; unavailable item-এর নাম সহ; **Cart অপরিবর্তিত**; Order তৈরি হয়নি |
| [ ] | ORD-09 | ❌ | অবৈধ `payment_method` (`BKASH`, ফাঁকা) | 400 |
| [ ] | ORD-10 | ❌ | `payment_method` ছাড়া | 400 |
| [ ] | ORD-11 | 🔒 | Body-তে `price`/`total_amount`/`unit_price` কারসাজি | উপেক্ষিত; DB price-এ হিসাব |
| [ ] | ORD-12 | 🔒 | Body-তে `"status":"COMPLETED"` / `"payment_status":"PAID"` | উপেক্ষিত; সবসময় PENDING |
| [ ] | ORD-13 | 🔒 | Body-তে `customer` অন্য user-এর ID | উপেক্ষিত; Order নিজের নামে |
| [ ] | ORD-14 | 🔒 | Body-তে custom `items` array দিয়ে Cart বাইপাস | উপেক্ষিত; শুধু Cart ব্যবহৃত |
| [ ] | ORD-15 | 🔒 | G Order place | 401 |
| [ ] | ORD-16 | 🔒 | A Order place | 403 |
| [ ] | ORD-17 | ✅ | **Rollback:** OrderItem/Payment তৈরির মাঝে exception (mock) | কোনো Order/OrderItem/Payment নেই; Cart অক্ষত |
| [ ] | ORD-18 | ❌ | একই Cart দিয়ে দ্রুত দুবার submit (double-click/concurrent) | মাত্র একটি Order; দ্বিতীয়টি 400 "Cart is empty" |
| [ ] | ORD-19 | ✅ | `order_number` collision-এ retry/unique নিশ্চিত | ✓ |

---

## 7. Order Viewing & Access (ORDV)

| ✔ | ID | Type | Scenario | Expected |
|---|---|---|---|---|
| [ ] | ORDV-01 | ✅ | C `GET /orders/` → শুধু নিজের Order | ✓ |
| [ ] | ORDV-02 | ✅ | A `GET /orders/` → সব Order | ✓ |
| [ ] | ORDV-03 | ✅ | C নিজের Order details/Bill | 200 |
| [ ] | ORDV-04 | ✅ | A যেকোনো Order details/Bill | 200 |
| [ ] | ORDV-05 | 🔒 | C অন্য Customer-এর Order details | **404** |
| [ ] | ORDV-06 | 🔒 | C অন্য Customer-এর Bill | **404** |
| [ ] | ORDV-07 | 🔒 | ক্রমিক ID অনুমান (IDOR) চালিয়ে অন্যের Order বের করার চেষ্টা | সব 404; response দিয়ে অস্তিত্ব বোঝা যায় না |
| [ ] | ORDV-08 | 🔒 | G Order list/details/bill | 401 |
| [ ] | ORDV-09 | ✅ | Order list-এ দুই Customer-এর Order মিশে যায় না | ✓ |
| [ ] | ORDV-10 | ✅ | Order list/Dashboard-এ N+1 query নেই (`assertNumQueries`) | ✓ |

---

## 8. Order Status (STS)

| ✔ | ID | Type | Scenario | Expected |
|---|---|---|---|---|
| [ ] | STS-01 | ✅ | A `PENDING → CONFIRMED → PREPARING → READY → COMPLETED` | প্রতি ধাপে 200 |
| [ ] | STS-02 | ✅ | A Order `CANCELLED` করে | 200 |
| [ ] | STS-03 | ✅ | C নিজের Order-এর বর্তমান Status দেখে (track) | ✓ |
| [ ] | STS-04 | ❌ | অবৈধ status (`SHIPPED`, ফাঁকা, null) | 400 |
| [ ] | STS-05 | ❌ | অস্তিত্বহীন Order ID | 404 |
| [ ] | STS-06 | 🔒 | C নিজের Order-এর status বদলানোর চেষ্টা (যেমন `CANCELLED`) | **403**; status অপরিবর্তিত |
| [ ] | STS-07 | 🔒 | C অন্যের Order-এর status বদলানো | 403 |
| [ ] | STS-08 | 🔒 | G status বদলানো | 401 |
| [ ] | STS-09 | 🔒 | `PUT/PATCH /orders/:id/` দিয়ে সরাসরি `status`/`total_amount` বদলানোর চেষ্টা | 405 (endpoint নেই) |
| [ ] | STS-10 | ✅ | Status বদলালে `total_amount`/items অপরিবর্তিত | ✓ |

---

## 9. Billing & Payment (PAY)

| ✔ | ID | Type | Scenario | Expected |
|---|---|---|---|---|
| [ ] | PAY-01 | ✅ | Bill-এ items/qty/unit price/subtotal/total/method/status সঠিক | ✓ |
| [ ] | PAY-02 | ✅ | Bill-এর total == Order.total_amount == Payment.amount | ✓ |
| [ ] | PAY-03 | ✅ | Food-এর দাম বা নাম বদলের পরও পুরোনো Bill একই থাকে | ✓ |
| [ ] | PAY-04 | ✅ | A `PATCH /payments/:id/ {"status":"PAID"}` | 200 |
| [ ] | PAY-05 | ✅ | A সব Payment list দেখে | ✓ |
| [ ] | PAY-06 | ❌ | অবৈধ payment status (`REFUNDED`) | 400 |
| [ ] | PAY-07 | 🔒 | PATCH-এ `method`/`amount`/`order` পাঠানো | উপেক্ষিত; অপরিবর্তিত |
| [ ] | PAY-08 | 🔒 | C `PATCH /payments/:id/` (নিজের Payment-ও) | 403 |
| [ ] | PAY-09 | 🔒 | C `GET /payments/` | 403 |
| [ ] | PAY-10 | 🔒 | G payments | 401 |
| [ ] | PAY-11 | ✅ | Payment `PAID` করলে Order status স্বয়ংক্রিয়ভাবে বদলায় না (স্বাধীন) | ✓ |

---

## 10. Customers (CUS)

| ✔ | ID | Type | Scenario | Expected |
|---|---|---|---|---|
| [ ] | CUS-01 | ✅ | A Customer list ও details | 200 |
| [ ] | CUS-02 | ✅ | তালিকায় শুধু `CUSTOMER` role; Admin নেই | ✓ |
| [ ] | CUS-03 | 🔒 | Response-এ `password`/hash/token নেই | ✓ |
| [ ] | CUS-04 | ❌ | Admin user-এর ID দিয়ে `/customers/:id/` | 404 |
| [ ] | CUS-05 | 🔒 | C `/customers/` ও `/customers/:id/` (নিজের ID-ও) | 403 |
| [ ] | CUS-06 | 🔒 | G | 401 |

---

## 11. Dashboard (DSH)

| ✔ | ID | Type | Scenario | Expected |
|---|---|---|---|---|
| [ ] | DSH-01 | ✅ | Total Foods/Categories/Customers/Orders সঠিক | ✓ |
| [ ] | DSH-02 | ✅ | `todays_orders` শুধু আজকের (Asia/Dhaka) | গতকালের Order বাদ |
| [ ] | DSH-03 | ✅ | `total_sales` = শুধু `COMPLETED` Order-এর যোগফল | ✓ |
| [ ] | DSH-04 | ✅ | `CANCELLED` Order sales-এ নেই | ✓ |
| [ ] | DSH-05 | ✅ | `PENDING/CONFIRMED/PREPARING/READY` sales-এ নেই | ✓ |
| [ ] | DSH-06 | ✅ | Order একদম না থাকলে `total_sales = "0.00"` (null নয়) | ✓ |
| [ ] | DSH-07 | ✅ | Completed Order পরে Cancelled হলে sales কমে | ✓ |
| [ ] | DSH-08 | ✅ | `recent_orders` নতুন আগে, সংখ্যা সীমিত | ✓ |
| [ ] | DSH-09 | ✅ | মধ্যরাত (23:59/00:01 +06:00) সীমানার Order সঠিক দিনে গণ্য | ✓ |
| [ ] | DSH-10 | 🔒 | C → 403; G → 401 | ✓ |

---

## 12. Model / DB Constraint Tests (DB)

> সরাসরি ORM (`objects.create`, `bulk_create`, raw) দিয়ে — serializer বাইপাস করে — যাতে DB-level সুরক্ষা প্রমাণিত হয়।

| ✔ | ID | Scenario | Expected |
|---|---|---|---|
| [ ] | DB-01 | `FoodItem(price=0 / -1)` | `IntegrityError` |
| [ ] | DB-02 | `RestaurantTable(capacity=0)` | `IntegrityError` |
| [ ] | DB-03 | Duplicate `table_number` | `IntegrityError` |
| [ ] | DB-04 | Duplicate `Category.name` | `IntegrityError` |
| [ ] | DB-05 | `CartItem(quantity=0)` | `IntegrityError` |
| [ ] | DB-06 | একই `(cart, food)` দুবার | `IntegrityError` |
| [ ] | DB-07 | `OrderItem(quantity=0)` / `unit_price<=0` | `IntegrityError` |
| [ ] | DB-08 | Duplicate `order_number` | `IntegrityError` |
| [ ] | DB-09 | Food আছে এমন Category `.delete()` | `ProtectedError` |
| [ ] | DB-10 | Order আছে এমন User `.delete()` | `ProtectedError` |
| [ ] | DB-11 | Food `.delete()` → `OrderItem.food IS NULL`, `food_name`/`unit_price` অক্ষত | ✓ |
| [ ] | DB-12 | User delete → Cart ও CartItem cascade | ✓ |
| [ ] | DB-13 | দ্বিতীয় Payment একই Order-এ | `IntegrityError` |
| [ ] | DB-14 | `Decimal` নির্ভুলতা (`0.1 + 0.2 == 0.30`), float ব্যবহার নেই | ✓ |

---

## 13. Cross-Cutting / Security (SEC)

| ✔ | ID | Type | Scenario | Expected |
|---|---|---|---|---|
| [ ] | SEC-01 | 🔒 | **Permission Matrix টেস্ট:** প্রতিটি endpoint × G/C/A — PRD 2.2 অনুযায়ী 200/401/403 | সব মেলে |
| [ ] | SEC-02 | 🔒 | Customer token দিয়ে সব Admin endpoint | 403 |
| [ ] | SEC-03 | 🔒 | Mass-assignment: সব write endpoint-এ অতিরিক্ত ফিল্ড (`id`, `role`, `is_staff`, `created_at`, `status`) | উপেক্ষিত |
| [ ] | SEC-04 | 🔒 | SQL injection/special chars (`' OR 1=1 --`, `<script>`) name/description-এ | ORM-এ নিরাপদ; ডেটা হিসেবে সংরক্ষিত, 500 নয় |
| [ ] | SEC-05 | 🔒 | কোনো response-এ stack trace/DEBUG পেজ নেই (`DEBUG=False`) | ✓ |
| [ ] | SEC-06 | ✅ | সব error JSON ফরম্যাটে (`{field:[..]}`/`{detail}`) | ✓ |
| [ ] | SEC-07 | ❌ | Malformed JSON body | 400 (500 নয়) |
| [ ] | SEC-08 | ❌ | ভুল HTTP method (`DELETE /orders/1/`) | 405 |
| [ ] | SEC-09 | ❌ | URL-এ নন-নিউমেরিক ID (`/foods/abc/`) | 404 |
| [ ] | SEC-10 | 🔒 | Token ও secret key repo-তে নেই; `.env` gitignored | ✓ (git grep) |
| [ ] | SEC-11 | 🔒 | CORS শুধু অনুমোদিত frontend origin-এর জন্য | ✓ |
| [ ] | SEC-12 | 🔒 | Upload করা ফাইলের নাম sanitize; path traversal (`../../x.jpg`) কাজ করে না | ✓ |
| [ ] | SEC-13 | 🔒 | Login-এ brute-force; throttle চালু থাকলে একাধিক ব্যর্থ চেষ্টার পর 429 | (ঐচ্ছিক) |
| [ ] | SEC-14 | ✅ | সব list endpoint-এর পুনরাবৃত্ত call-এ ডেটা সঙ্গত (idempotent GET) | ✓ |

---

## 14. End-to-End Smoke Flow (ম্যানুয়াল / Postman)

- [ ] Admin: Category → Food (image সহ) → Table তৈরি
- [ ] Customer: Register → Login → Menu দেখা → Cart-এ ২টি আইটেম → Quantity বদল → Checkout (CARD)
- [ ] Customer: My Orders-এ Order দেখা, Bill দেখা
- [ ] Admin: Order `CONFIRMED → PREPARING → READY → COMPLETED`; Payment `PAID`
- [ ] Admin: Dashboard-এ `total_sales` বাড়লো কিনা
- [ ] Admin: Food-এর price বদল → Customer-এর পুরোনো Bill অপরিবর্তিত
- [ ] Admin: একটি Order `CANCELLED` → Sales থেকে বাদ
- [ ] Customer দিয়ে Admin URL-এ সরাসরি hit → 403