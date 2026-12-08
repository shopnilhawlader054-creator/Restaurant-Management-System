import React, { useState, useMemo } from "react";
import {
  ShoppingCart,
  Star,
  Plus,
  Minus,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Crown,
  Sparkles,
  ChefHat,
  Quote,
  Utensils,
  Flame,
  Soup,
  Croissant,
  IceCream,
  GlassWater,
  User,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

// Mock data structured to match your DRF API (/api/categories/ & /api/foods/)
const INITIAL_CATEGORIES = [
  { id: "all", name: "All Menu", icon: Utensils },
  { id: 1, name: "Biryani", icon: Flame },
  { id: 2, name: "Kebabs", icon: Utensils },
  { id: 3, name: "Curries", icon: Soup },
  { id: 4, name: "Breads", icon: Croissant },
  { id: 5, name: "Desserts", icon: IceCream },
  { id: 6, name: "Drinks", icon: GlassWater },
];

const INITIAL_FOODS = [
  {
    id: 101,
    name: "Jeera Chawal",
    description: "Aromatic, soft, and flavourful basmati rice tempered with cumin.",
    price: 5.99,
    oldPrice: 7.99,
    rating: 4.5,
    category: 1,
    is_available: true,
    image:
      "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 102,
    name: "Mughlai Chicken",
    description: "Tender chicken simmered in a rich, royal cashew and Mughlai gravy.",
    price: 8.99,
    oldPrice: 10.99,
    rating: 4.8,
    category: 3,
    is_available: true,
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 103,
    name: "Palak Paneer",
    description: "Soft cottage cheese cubes folded into a velvety spinach gravy.",
    price: 7.99,
    oldPrice: 9.99,
    rating: 4.6,
    category: 3,
    is_available: true,
    image:
      "https://images.unsplash.com/photo-1618449840665-9ed506d73a34?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 104,
    name: "Royal Seekh Kebab",
    description: "Charcoal-grilled minced lamb skewers infused with saffron & spices.",
    price: 9.49,
    oldPrice: 11.99,
    rating: 4.9,
    category: 2,
    is_available: true,
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80",
  },
];

export default function HomePage({
  // Pass real props from your AuthContext / CartContext / React Router
  user = null, // e.g. { username: "shopnil", role: "CUSTOMER" | "ADMIN" }
  cartCount = 2,
  onAddToCart,
  onNavigate = (path) => console.log("Navigate to:", path),
  onLogout,
}) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  // Track per-card quantity selection before adding to cart (PRD F5: quantity >= 1)
  const [quantities, setQuantities] = useState({
    101: 1,
    102: 1,
    103: 1,
    104: 1,
  });
  const [toastMessage, setToastMessage] = useState("");

  // Filter only available foods (PRD BR-3: Unavailable food cannot be ordered by Customers)
  const visibleFoods = useMemo(() => {
    return INITIAL_FOODS.filter((food) => {
      if (!food.is_available) return false;
      if (selectedCategory === "all") return true;
      return food.category === selectedCategory;
    });
  }, [selectedCategory]);

  const handleQuantityChange = (foodId, delta) => {
    setQuantities((prev) => {
      const current = prev[foodId] || 1;
      // PRD 7.1 Edge Case: Minimum quantity is 1; decrement disabled at 1
      const next = Math.max(1, current + delta);
      return { ...prev, [foodId]: next };
    });
  };

  const handleAddClick = (food) => {
    const qty = quantities[food.id] || 1;

    // PRD BR-1 & Section 2.2: Guest cannot use cart -> redirect to Login
    if (!user) {
      onNavigate("/login");
      return;
    }

    if (onAddToCart) {
      onAddToCart({ food_id: food.id, quantity: qty });
    }

    setToastMessage(`Added ${qty} × ${food.name} to your cart`);
    setTimeout(() => setToastMessage(""), 3000);
  };

  return (
    <div
      className="min-h-screen bg-[#FAF3E8] text-[#2A0808] selection:bg-[#E5B84B] selection:text-[#2A0808]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 rounded-full border border-[#E5B84B] bg-[#3B0D0C] px-5 py-3 text-sm font-medium text-[#FAF3E8] shadow-2xl">
          {toastMessage}
        </div>
      )}

      {/* =========================================================
          1. NAVBAR + HERO SECTION (Deep Royal Burgundy & Gold)
      ========================================================= */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#230606] via-[#3B0D0C] to-[#561412] text-[#FAF3E8]">
        {/* Subtle Decorative Gold Arc */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full border border-[#E5B84B]/20" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-[440px] w-[440px] rounded-full border border-[#E5B84B]/15" />

        {/* Navigation Bar */}
        <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          {/* Brand Logo */}
          <button
            onClick={() => onNavigate("/")}
            className="flex items-center gap-3 text-left"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5B84B]/60 bg-[#4A1110] text-[#E5B84B]">
              <Crown className="h-5 w-5" />
            </div>
            <div>
              <span
                className="block text-lg font-bold tracking-wide text-[#FAF3E8]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                The Mughlai Room
              </span>
              <span className="block text-[10px] uppercase tracking-[0.25em] text-[#E5B84B]">
                Restaurant
              </span>
            </div>
          </button>

          {/* Center Nav Links */}
          <div className="hidden items-center gap-8 text-sm font-medium text-[#EBD9C3] md:flex">
            <button
              onClick={() => onNavigate("/")}
              className="text-[#E5B84B] transition"
            >
              Home
            </button>
            <button
              onClick={() => onNavigate("/menu")}
              className="transition hover:text-[#E5B84B]"
            >
              Menu
            </button>
            {user?.role === "CUSTOMER" && (
              <button
                onClick={() => onNavigate("/my-orders")}
                className="transition hover:text-[#E5B84B]"
              >
                My Orders
              </button>
            )}
            <a href="#story" className="transition hover:text-[#E5B84B]">
              Our Story
            </a>
            <a href="#reviews" className="transition hover:text-[#E5B84B]">
              Reviews
            </a>
          </div>

          {/* Right Auth / Cart / Role Actions (PRD Section 2.1 & 2.2) */}
          <div className="flex items-center gap-3">
            {user?.role === "ADMIN" && (
              <button
                onClick={() => onNavigate("/admin/dashboard")}
                className="flex items-center gap-2 rounded-full border border-[#E5B84B]/50 bg-[#4A1110] px-4 py-2 text-xs font-semibold text-[#E5B84B] transition hover:bg-[#5E1614]"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>Admin Panel</span>
              </button>
            )}

            {user?.role === "CUSTOMER" && (
              <button
                onClick={() => onNavigate("/cart")}
                className="relative flex items-center gap-2 rounded-full border border-[#E5B84B]/40 bg-[#4A1110] px-4 py-2 text-sm font-medium text-[#FAF3E8] transition hover:border-[#E5B84B]"
              >
                <ShoppingCart className="h-4 w-4 text-[#E5B84B]" />
                <span className="hidden sm:inline">Cart</span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#E5B84B] text-xs font-bold text-[#2A0808]">
                  {cartCount}
                </span>
              </button>
            )}

            {!user ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onNavigate("/login")}
                  className="rounded-full px-4 py-2 text-sm font-medium text-[#FAF3E8] transition hover:text-[#E5B84B]"
                >
                  Login
                </button>
                <button
                  onClick={() => onNavigate("/register")}
                  className="rounded-full bg-[#E5B84B] px-5 py-2.5 text-sm font-semibold text-[#2A0808] shadow-lg transition hover:bg-[#f0c75e]"
                >
                  Order Now
                </button>
              </div>
            ) : (
              <button
                onClick={onLogout}
                title="Logout"
                className="flex items-center gap-1.5 rounded-full bg-[#E5B84B] px-4 py-2 text-xs font-bold text-[#2A0808] transition hover:bg-[#f0c75e]"
              >
                <User className="h-3.5 w-3.5" />
                <span>{user.username}</span>
                <LogOut className="ml-1 h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </nav>

        {/* Hero Content Grid */}
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-24 pt-10 lg:grid-cols-12 lg:px-10 lg:pb-28 lg:pt-14">
          {/* Left Typography */}
          <div className="lg:col-span-6">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5B84B]/30 bg-[#4A1110]/70 px-3.5 py-1 text-xs font-medium tracking-wider text-[#E5B84B]">
              <Sparkles className="h-3.5 w-3.5" />
              ROYAL CULINARY HERITAGE
            </span>
            <h1
              className="text-4xl font-bold leading-[1.12] tracking-tight text-[#FAF3E8] sm:text-5xl lg:text-6xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Authentic <br />
              Mughlai <br />
              Flavours <br />
              <span className="text-[#E5B84B]">Start Here.</span>
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#E2CEB5]">
              From rich aromatic biryanis to royal slow-cooked curries, experience
              the timeless taste of Mughlai cuisine delivered fresh to your table.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigate("/menu")}
                className="inline-flex items-center gap-2 rounded-full bg-[#E5B84B] px-7 py-3.5 text-sm font-bold text-[#2A0808] shadow-xl transition hover:bg-[#f2ca63]"
              >
                <span>Explore Menu</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              {!user && (
                <button
                  onClick={() => onNavigate("/register")}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E5B84B]/50 px-6 py-3.5 text-sm font-semibold text-[#FAF3E8] transition hover:bg-[#4A1110]"
                >
                  Create Account
                </button>
              )}
            </div>
          </div>

          {/* Right Feast Visual */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-full border-4 border-[#E5B84B]/40 p-3 shadow-[0_25px_70px_rgba(0,0,0,0.65)]">
              <img
                src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=85"
                alt="Royal Mughlai Biryani Feast"
                className="h-full w-full rounded-full object-cover"
              />
            </div>
            {/* Floating Rating Badge */}
            <div className="absolute -bottom-3 left-6 rounded-2xl border border-[#E5B84B]/40 bg-[#2C0908]/95 px-4 py-3 shadow-xl backdrop-blur-sm sm:left-12">
              <div className="flex items-center gap-1 text-[#E5B84B]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-[#E5B84B]" />
                ))}
              </div>
              <p className="mt-1 text-xs font-semibold text-[#FAF3E8]">
                4.9/5 Rated by 1,200+ Diners
              </p>
            </div>
          </div>
        </div>

        {/* Decorative Bottom Scalloped Divider */}
        <div className="relative h-6 w-full bg-[#FAF3E8]">
          <div className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#FAF3E8] bg-[#561412] text-[#E5B84B]">
            <Sparkles className="h-4 w-4" />
          </div>
        </div>
      </header>

      {/* =========================================================
          2. BROWSE BY CATEGORY (PRD F2 & F3)
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 pt-12 lg:px-10">
        <div className="flex items-center justify-between">
          <h2
            className="text-2xl font-bold text-[#2A0808] sm:text-3xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Browse by Category
          </h2>
          <button
            onClick={() => onNavigate("/menu")}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#6E1916] transition hover:text-[#2A0808]"
          >
            <span>View all</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Category Pill Grid */}
        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {INITIAL_CATEGORIES.map((cat) => {
            const IconComponent = cat.icon;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`group flex flex-col items-center justify-center rounded-2xl border p-5 transition-all duration-200 ${
                  isActive
                    ? "border-[#561412] bg-[#561412] text-[#FAF3E8] shadow-lg"
                    : "border-[#E6D5BC] bg-white/80 text-[#3B0D0C] hover:border-[#E5B84B] hover:bg-white"
                }`}
              >
                <div
                  className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl transition ${
                    isActive
                      ? "bg-[#E5B84B]/20 text-[#E5B84B]"
                      : "bg-[#FAF3E8] text-[#6E1916] group-hover:bg-[#E5B84B]/20"
                  }`}
                >
                  <IconComponent className="h-6 w-6" />
                </div>
                <span className="text-xs font-semibold tracking-wide">
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* =========================================================
          3. OUR SIGNATURE DISHES (PRD F3 & F5 Cart Controls)
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="text-center">
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-10 bg-[#D4A843]" />
            <span className="text-[#D4A843]">✦</span>
            <h2
              className="text-3xl font-bold text-[#2A0808] sm:text-4xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Our Signature Dishes
            </h2>
            <span className="text-[#D4A843]">✦</span>
            <span className="h-[1px] w-10 bg-[#D4A843]" />
          </div>
          <p className="mt-2 text-sm text-[#6B4E46]">
            A handpicked selection of our most-loved Mughlai classics.
          </p>
        </div>

        {/* Dish Cards Grid */}
        <div className="relative mt-14">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visibleFoods.slice(0, 3).map((food) => {
              const qty = quantities[food.id] || 1;
              return (
                <div
                  key={food.id}
                  className="relative flex flex-col justify-between rounded-3xl bg-[#4E1210] p-6 text-[#FAF3E8] shadow-xl transition-transform duration-200 hover:-translate-y-1"
                >
                  {/* Top Row: Dish Name + Floating Square Food Image + Price */}
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="max-w-[45%]">
                        <h3
                          onClick={() => onNavigate(`/foods/${food.id}`)}
                          className="cursor-pointer text-xl font-bold leading-snug text-[#FAF3E8] hover:text-[#E5B84B]"
                          style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                          {food.name}
                        </h3>
                        <div className="mt-2 flex items-center gap-1 text-xs text-[#E5B84B]">
                          {[...Array(5)].map((_, idx) => (
                            <Star
                              key={idx}
                              className="h-3.5 w-3.5 fill-[#E5B84B]"
                            />
                          ))}
                          <span className="ml-1 font-semibold text-[#FAF3E8]">
                            {food.rating}
                          </span>
                        </div>
                      </div>

                      {/* Angled Dish Photo */}
                      <div className="-mt-10 h-24 w-24 shrink-0 rotate-6 overflow-hidden rounded-2xl border-2 border-[#E5B84B] bg-[#2A0808] shadow-lg">
                        <img
                          src={food.image}
                          alt={food.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      {/* Price Tag */}
                      <div className="text-right">
                        <span className="block text-[10px] uppercase tracking-wider text-[#E2CEB5]">
                          Price
                        </span>
                        <span className="text-lg font-extrabold text-[#FAF3E8]">
                          ${food.price.toFixed(2)}
                        </span>
                        {food.oldPrice && (
                          <span className="block text-xs text-[#C7A89E] line-through">
                            ${food.oldPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Description */}
                    <p className="mt-4 text-xs leading-relaxed text-[#E8D7C5]">
                      {food.description}
                    </p>
                  </div>

                  {/* Bottom Row: Quantity Stepper + Add to Cart Button */}
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#FAF3E8]/15 pt-4">
                    {/* Quantity Controls (PRD 7.1: disabled minus when qty === 1) */}
                    <div className="flex items-center gap-3 rounded-full bg-[#E5B84B] px-3 py-1.5 text-[#2A0808]">
                      <button
                        type="button"
                        disabled={qty <= 1}
                        onClick={() => handleQuantityChange(food.id, -1)}
                        className="flex h-5 w-5 items-center justify-center rounded-full transition hover:bg-[#2A0808]/10 disabled:opacity-40"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[16px] text-center text-xs font-bold">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQuantityChange(food.id, 1)}
                        className="flex h-5 w-5 items-center justify-center rounded-full transition hover:bg-[#2A0808]/10"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Add to Cart CTA */}
                    <button
                      type="button"
                      onClick={() => handleAddClick(food)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E5B84B] px-4 py-2 text-xs font-bold text-[#2A0808] shadow transition hover:bg-[#f3cb65]"
                    >
                      <ShoppingCart className="h-3.5 w-3.5" />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Decorative Carousel Arrows (Desktop) */}
          <button
            onClick={() => onNavigate("/menu")}
            aria-label="Previous dishes"
            className="absolute -left-4 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#2A0808] text-[#FAF3E8] shadow-lg transition hover:bg-[#561412] xl:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => onNavigate("/menu")}
            aria-label="Next dishes"
            className="absolute -right-4 top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-[#2A0808] text-[#FAF3E8] shadow-lg transition hover:bg-[#561412] xl:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </section>

      {/* =========================================================
          4. THE LEGACY OF MUGHLAI CUISINE (Brand Story Section)
      ========================================================= */}
      <section
        id="story"
        className="border-y border-[#E6D5BC] bg-[#F5EAD7]/70 py-16"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:px-10">
          {/* Left Pot Image */}
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-3xl border-2 border-[#E5B84B]/50 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=700&q=80"
                alt="Traditional Brass Handi Biryani"
                className="h-72 w-full object-cover"
              />
            </div>
          </div>

          {/* Middle Narrative */}
          <div className="lg:col-span-4">
            <h2
              className="text-3xl font-bold leading-tight text-[#2A0808]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              The Legacy of <br />
              Mughlai Cuisine
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5E433B]">
              A rich culinary tradition born in royal kitchens, known for its bold
              flavours, aromatic whole spices, saffron infusions, and slow-cooked
              perfection passed down across generations.
            </p>
          </div>

          {/* Right 3 Feature Highlights */}
          <div className="space-y-5 lg:col-span-4">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4A843] bg-white text-[#6E1916]">
                <Crown className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#2A0808]">
                  Royal Origins
                </h3>
                <p className="mt-0.5 text-xs text-[#6B4E46]">
                  Recipes inspired by the grandeur of historic royal courts.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4A843] bg-white text-[#6E1916]">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#2A0808]">
                  Rich &amp; Aromatic
                </h3>
                <p className="mt-0.5 text-xs text-[#6B4E46]">
                  A balanced blend of hand-ground spices and slow dum cooking.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D4A843] bg-white text-[#6E1916]">
                <ChefHat className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#2A0808]">
                  Timeless Favourites
                </h3>
                <p className="mt-0.5 text-xs text-[#6B4E46]">
                  Iconic dishes prepared fresh to order for every guest.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          5. CUSTOMER REVIEWS (Bento Testimonial Grid)
      ========================================================= */}
      <section id="reviews" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="text-center">
          <div className="inline-flex items-center gap-3">
            <span className="h-[1px] w-10 bg-[#D4A843]" />
            <span className="text-[#D4A843]">✦</span>
            <h2
              className="text-3xl font-bold text-[#2A0808] sm:text-4xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Customer Reviews
            </h2>
            <span className="text-[#D4A843]">✦</span>
            <span className="h-[1px] w-10 bg-[#D4A843]" />
          </div>
          <p className="mt-2 text-sm text-[#6B4E46]">
            What our guests say about their Mughlai dining experience.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: Food Photo */}
          <div className="h-48 overflow-hidden rounded-3xl shadow-md">
            <img
              src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
              alt="Guest biryani dish"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Card 2: Dark Burgundy Quote */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#4E1210] p-6 text-[#FAF3E8] shadow-md">
            <Quote className="h-7 w-7 text-[#E5B84B]" />
            <p className="my-3 text-sm font-medium leading-relaxed">
              &ldquo;Authentic flavours and rich taste. A true Mughlai
              experience!&rdquo;
            </p>
            <div className="flex items-center gap-1 text-[#E5B84B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#E5B84B]" />
              ))}
            </div>
          </div>

          {/* Card 3: Cream Quote */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#E6D5BC] bg-white p-6 text-[#2A0808] shadow-md">
            <Quote className="h-7 w-7 text-[#E5B84B]" />
            <p className="my-3 text-sm font-medium leading-relaxed">
              &ldquo;The kebabs were perfectly cooked and full of smoky
              flavour.&rdquo;
            </p>
            <div className="flex items-center gap-1 text-[#E5B84B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#E5B84B]" />
              ))}
            </div>
          </div>

          {/* Card 4: Cream Quote */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#E6D5BC] bg-white p-6 text-[#2A0808] shadow-md">
            <Quote className="h-7 w-7 text-[#E5B84B]" />
            <p className="my-3 text-sm font-medium leading-relaxed">
              &ldquo;Great food, smooth online ordering, and super fast
              service!&rdquo;
            </p>
            <div className="flex items-center gap-1 text-[#E5B84B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#E5B84B]" />
              ))}
            </div>
          </div>

          {/* Card 5: Curry Photo */}
          <div className="h-48 overflow-hidden rounded-3xl shadow-md">
            <img
              src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80"
              alt="Royal curry bowl"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Card 6: Dark Burgundy Quote */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#4E1210] p-6 text-[#FAF3E8] shadow-md">
            <Quote className="h-7 w-7 text-[#E5B84B]" />
            <p className="my-3 text-sm font-medium leading-relaxed">
              &ldquo;Loved the biryani! A must-visit for Mughlai food
              lovers.&rdquo;
            </p>
            <div className="flex items-center gap-1 text-[#E5B84B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#E5B84B]" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          6. FOOTER
      ========================================================= */}
      <footer className="bg-[#230606] text-[#E2CEB5]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 border-b border-[#FAF3E8]/10 px-6 py-10 md:flex-row lg:px-10">
          <div className="flex items-center gap-3">
            <Crown className="h-6 w-6 text-[#E5B84B]" />
            <span
              className="text-lg font-bold text-[#FAF3E8]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              The Mughlai Room
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs font-medium">
            <button onClick={() => onNavigate("/")} className="hover:text-[#E5B84B]">
              Home
            </button>
            <button onClick={() => onNavigate("/menu")} className="hover:text-[#E5B84B]">
              Menu
            </button>
            <button onClick={() => onNavigate("/login")} className="hover:text-[#E5B84B]">
              Login
            </button>
            <button onClick={() => onNavigate("/register")} className="hover:text-[#E5B84B]">
              Register
            </button>
          </div>
        </div>

        <div className="py-5 text-center text-xs text-[#B69B84]">
          © {new Date().getFullYear()} The Mughlai Room. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}