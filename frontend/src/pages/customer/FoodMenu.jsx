import React, { useState, useMemo, useEffect, useRef } from "react";
import Wnavber from "../../components/common/Wnavber";
import {
  ShoppingCart,
  Star,
  Plus,
  Minus,
  ArrowRight,
  Crown,
  Search,
  X,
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

/* =========================================================
   ANIMATION LAYER (same rules as Home: 200–600ms, ease-out,
   scroll reveal plays once, fade-only on mobile,
   prefers-reduced-motion respected)
========================================================= */
const ANIMATION_CSS = `
  @keyframes mr-fade-in { from { opacity: 0; } to { opacity: 1; } }
  @keyframes mr-slide-up {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes mr-toast-in {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .mr-nav-in   { animation: mr-fade-in 500ms ease-out both; }
  .mr-title-in { animation: mr-slide-up 600ms ease-out 100ms both; }
  .mr-desc-in  { animation: mr-fade-in 600ms ease-out 300ms both; }
  .mr-toast    { animation: mr-toast-in 250ms ease-out both; }

  .mr-rv {
    opacity: 0;
    transition-property: opacity, transform;
    transition-timing-function: ease-out;
  }
  .mr-rv-up   { transform: translateY(20px); }
  .mr-rv-fade { transform: none; }
  .mr-rv.mr-visible { opacity: 1; transform: none; }

  @media (max-width: 767px) {
    .mr-rv-up { transform: none; }
    .mr-title-in { animation-name: mr-fade-in; }
  }

  @media (prefers-reduced-motion: reduce) {
    .mr-nav-in, .mr-title-in, .mr-desc-in, .mr-toast { animation: none !important; }
    .mr-rv {
      opacity: 1 !important;
      transform: none !important;
      transition: none !important;
    }
  }
`;

function Reveal({
  children,
  variant = "up", // "up" | "fade"
  delay = 0,
  duration = 400,
  className = "",
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect(); // animate once
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`mr-rv mr-rv-${variant} ${visible ? "mr-visible" : ""} ${className}`}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* =========================================================
   MOCK DATA — shaped like your DRF API
   (/api/categories/ & /api/foods/). Replace with fetch().
========================================================= */
const CATEGORIES = [
  { id: "all", name: "All Menu", icon: Utensils },
  { id: 1, name: "Biryani", icon: Flame },
  { id: 2, name: "Kebabs", icon: Utensils },
  { id: 3, name: "Curries", icon: Soup },
  { id: 4, name: "Breads", icon: Croissant },
  { id: 5, name: "Desserts", icon: IceCream },
  { id: 6, name: "Drinks", icon: GlassWater },
];

const CATEGORY_ICON = Object.fromEntries(
  CATEGORIES.filter((c) => c.id !== "all").map((c) => [c.id, c.icon])
);

const FOODS = [
  {
    id: 101,
    name: "Jeera Chawal",
    description: "Aromatic basmati rice tempered with cumin and ghee.",
    price: 5.99,
    oldPrice: 7.99,
    rating: 4.5,
    category: 1,
    is_available: true,
    image:
      "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 105,
    name: "Hyderabadi Dum Biryani",
    description: "Slow-cooked layered rice with marinated meat, saffron and fried onions.",
    price: 12.99,
    oldPrice: 14.99,
    rating: 4.9,
    category: 1,
    is_available: true,
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 106,
    name: "Awadhi Chicken Biryani",
    description: "Fragrant, mildly spiced biryani sealed and cooked in its own steam.",
    price: 11.49,
    rating: 4.7,
    category: 1,
    is_available: true,
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 104,
    name: "Royal Seekh Kebab",
    description: "Charcoal-grilled minced lamb skewers infused with saffron and spices.",
    price: 9.49,
    oldPrice: 11.99,
    rating: 4.9,
    category: 2,
    is_available: true,
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 107,
    name: "Galouti Kebab",
    description: "Melt-in-the-mouth minced lamb patties finished on a griddle.",
    price: 10.49,
    rating: 4.8,
    category: 2,
    is_available: false,
    image: "",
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
    id: 108,
    name: "Lamb Rogan Josh",
    description: "Kashmiri-style lamb braised with whole spices and yoghurt.",
    price: 10.99,
    rating: 4.7,
    category: 3,
    is_available: true,
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 109,
    name: "Butter Naan",
    description: "Soft tandoor-baked flatbread brushed with butter.",
    price: 2.49,
    rating: 4.6,
    category: 4,
    is_available: true,
    image: "",
  },
  {
    id: 110,
    name: "Garlic Naan",
    description: "Tandoor naan topped with roasted garlic and fresh coriander.",
    price: 2.99,
    rating: 4.7,
    category: 4,
    is_available: true,
    image: "",
  },
  {
    id: 111,
    name: "Shahi Tukda",
    description: "Fried bread soaked in saffron rabri and topped with pistachios.",
    price: 5.49,
    rating: 4.8,
    category: 5,
    is_available: true,
    image: "",
  },
  {
    id: 112,
    name: "Gulab Jamun",
    description: "Warm milk dumplings in cardamom and rose syrup.",
    price: 4.49,
    rating: 4.5,
    category: 5,
    is_available: true,
    image: "",
  },
  {
    id: 113,
    name: "Mango Lassi",
    description: "Chilled yoghurt drink blended with ripe Alphonso mango.",
    price: 3.99,
    rating: 4.6,
    category: 6,
    is_available: true,
    image: "",
  },
  {
    id: 114,
    name: "Masala Chai",
    description: "Slow-brewed tea with ginger, cardamom and milk.",
    price: 2.49,
    rating: 4.4,
    category: 6,
    is_available: true,
    image: "",
  },
];

const SORT_OPTIONS = [
  { value: "recommended", label: "Recommended" },
  { value: "rating", label: "Top rated" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

/* Food image with a graceful fallback when no image is available */
function FoodImage({ food }) {
  const [failed, setFailed] = useState(false);
  const FallbackIcon = CATEGORY_ICON[food.category] || Utensils;

  if (!food.image || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#561412] to-[#2A0808] text-[#E5B84B]/70">
        <FallbackIcon className="h-12 w-12" />
      </div>
    );
  }
  return (
    <img
      src={food.image}
      alt={food.name}
      loading="lazy"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
    />
  );
}

export default function FoodMenu({
  // Pass real props from your AuthContext / CartContext / React Router
  user = null, // e.g. { username: "shopnil", role: "CUSTOMER" | "ADMIN" }
  cartCount = 0,
  onAddToCart,
  onNavigate = (path) => console.log("Navigate to:", path),
  onLogout,
}) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("recommended");
  const [quantities, setQuantities] = useState({});
  const [toastMessage, setToastMessage] = useState("");

  const visibleFoods = useMemo(() => {
    const term = search.trim().toLowerCase();
    const list = FOODS.filter((food) => {
      if (selectedCategory !== "all" && food.category !== selectedCategory) return false;
      if (term && !`${food.name} ${food.description}`.toLowerCase().includes(term)) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === "rating") sorted.sort((a, b) => b.rating - a.rating);
    if (sortBy === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") sorted.sort((a, b) => b.price - a.price);
    return sorted;
  }, [selectedCategory, search, sortBy]);

  const handleQuantityChange = (foodId, delta) => {
    setQuantities((prev) => {
      const current = prev[foodId] || 1;
      // Minimum quantity is 1; decrement disabled at 1
      return { ...prev, [foodId]: Math.max(1, current + delta) };
    });
  };

  const handleAddClick = (food) => {
    // Guests cannot use the cart -> redirect to Login
    if (!user) {
      onNavigate("/login");
      return;
    }
    // Unavailable food cannot be ordered
    if (!food.is_available) return;

    const qty = quantities[food.id] || 1;
    if (onAddToCart) onAddToCart({ food_id: food.id, quantity: qty });

    setToastMessage(`Added ${qty} × ${food.name} to your cart`);
    setTimeout(() => setToastMessage(""), 3000);
  };

  const resetFilters = () => {
    setSelectedCategory("all");
    setSearch("");
    setSortBy("recommended");
  };

  return (
    <div
      className="min-h-screen bg-[#FAF3E8] text-[#2A0808] selection:bg-[#E5B84B] selection:text-[#2A0808]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{ANIMATION_CSS}</style>

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="mr-toast fixed bottom-6 right-6 z-50 rounded-full border border-[#E5B84B] bg-[#3B0D0C] px-5 py-3 text-sm font-medium text-[#FAF3E8] shadow-2xl"
        >
          {toastMessage}
        </div>
      )}

      {/* =========================================================
          NAVBAR + PAGE HEADER
      ========================================================= */}
    <Wnavber/>
      {/* =========================================================
          FILTERS: search + sort + category pills
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 pt-10 lg:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Search */}
          <div className="relative w-full md:max-w-sm">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B4E46]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search dishes"
              aria-label="Search dishes"
              className="w-full rounded-full border border-[#E6D5BC] bg-white py-2.5 pl-11 pr-10 text-sm text-[#2A0808] outline-none transition placeholder:text-[#9A8178] focus:border-[#E5B84B] focus:ring-2 focus:ring-[#E5B84B]/40"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[#6B4E46] transition hover:bg-[#FAF3E8]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Sort */}
          <label className="flex items-center gap-3 text-sm font-medium text-[#5E433B]">
            <span>Sort by</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-full border border-[#E6D5BC] bg-white px-4 py-2.5 text-sm text-[#2A0808] outline-none transition focus:border-[#E5B84B] focus:ring-2 focus:ring-[#E5B84B]/40"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Category pills */}
        <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
          {CATEGORIES.map((cat) => {
            const IconComponent = cat.icon;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                aria-pressed={isActive}
                className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold tracking-wide transition-colors duration-200 ease-out ${
                  isActive
                    ? "border-[#E5B84B] bg-[#561412] text-[#FAF3E8] shadow-md ring-2 ring-[#E5B84B]/50"
                    : "border-[#E6D5BC] bg-white/80 text-[#3B0D0C] hover:border-[#E5B84B] hover:bg-white"
                }`}
              >
                <IconComponent
                  className={`h-4 w-4 ${isActive ? "text-[#E5B84B]" : "text-[#6E1916]"}`}
                />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* =========================================================
          FOOD GRID
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-8 lg:px-10">
        <p className="text-sm text-[#6B4E46]" aria-live="polite">
          {visibleFoods.length} {visibleFoods.length === 1 ? "dish" : "dishes"}
        </p>

        {visibleFoods.length === 0 ? (
          <div className="mt-8 rounded-3xl border border-[#E6D5BC] bg-white px-6 py-14 text-center">
            <Utensils className="mx-auto h-8 w-8 text-[#E5B84B]" />
            <h2
              className="mt-4 text-xl font-bold text-[#2A0808]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              No dishes match your search
            </h2>
            <p className="mt-2 text-sm text-[#6B4E46]">
              Try a different word or choose another category.
            </p>
            <button
              onClick={resetFilters}
              className="mt-6 rounded-full bg-[#E5B84B] px-6 py-2.5 text-sm font-bold text-[#2A0808] transition hover:bg-[#f3cb65] active:scale-95"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visibleFoods.map((food, index) => {
              const qty = quantities[food.id] || 1;
              const unavailable = !food.is_available;
              return (
                <Reveal
                  key={food.id}
                  duration={400}
                  delay={(index % 4) * 100}
                  className="h-full"
                >
                  <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E6D5BC] bg-white shadow-md transition duration-300 ease-out hover:-translate-y-1 hover:border-[#E5B84B] hover:shadow-xl">
                    {/* Image */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#2A0808]">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/foods/${food.id}`)}
                        aria-label={`View ${food.name}`}
                        className="block h-full w-full"
                      >
                        <FoodImage food={food} />
                      </button>
                      {unavailable && (
                        <span className="absolute left-3 top-3 rounded-full bg-[#2A0808]/90 px-3 py-1 text-[11px] font-semibold text-[#FAF3E8]">
                          Currently unavailable
                        </span>
                      )}
                    </div>

                    {/* Body */}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-start justify-between gap-3">
                        <h3
                          onClick={() => onNavigate(`/foods/${food.id}`)}
                          className="cursor-pointer text-lg font-bold leading-snug text-[#2A0808] transition-colors duration-200 hover:text-[#6E1916]"
                          style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                          {food.name}
                        </h3>
                        <div className="flex shrink-0 items-center gap-1 text-xs font-semibold text-[#2A0808]">
                          <Star className="h-3.5 w-3.5 fill-[#E5B84B] text-[#E5B84B]" />
                          {food.rating}
                        </div>
                      </div>

                      <p className="mt-2 flex-1 text-xs leading-relaxed text-[#6B4E46]">
                        {food.description}
                      </p>

                      <div className="mt-4 flex items-baseline gap-2">
                        <span className="text-lg font-extrabold text-[#3B0D0C]">
                          ${food.price.toFixed(2)}
                        </span>
                        {food.oldPrice && (
                          <span className="text-xs text-[#9A8178] line-through">
                            ${food.oldPrice.toFixed(2)}
                          </span>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="mt-4 flex items-center gap-3 border-t border-[#E6D5BC] pt-4">
                        {/* Quantity */}
                        <div
                          className={`flex items-center gap-2 rounded-full border border-[#E6D5BC] bg-[#FAF3E8] px-2 py-1 ${
                            unavailable ? "opacity-50" : ""
                          }`}
                        >
                          <button
                            type="button"
                            disabled={unavailable || qty <= 1}
                            onClick={() => handleQuantityChange(food.id, -1)}
                            aria-label={`Decrease quantity of ${food.name}`}
                            className="flex h-6 w-6 items-center justify-center rounded-full text-[#3B0D0C] transition duration-200 hover:bg-[#E5B84B]/30 active:scale-90 disabled:opacity-40 disabled:active:scale-100"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[18px] text-center text-xs font-bold text-[#2A0808]">
                            {qty}
                          </span>
                          <button
                            type="button"
                            disabled={unavailable}
                            onClick={() => handleQuantityChange(food.id, 1)}
                            aria-label={`Increase quantity of ${food.name}`}
                            className="flex h-6 w-6 items-center justify-center rounded-full text-[#3B0D0C] transition duration-200 hover:bg-[#E5B84B]/30 active:scale-90 disabled:active:scale-100"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        {/* Add to cart */}
                        <button
                          type="button"
                          disabled={unavailable}
                          onClick={() => handleAddClick(food)}
                          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E5B84B] px-4 py-2 text-xs font-bold text-[#2A0808] shadow transition duration-200 ease-out hover:bg-[#f3cb65] active:scale-95 disabled:cursor-not-allowed disabled:bg-[#E6D5BC] disabled:text-[#9A8178] disabled:shadow-none disabled:active:scale-100"
                        >
                          <ShoppingCart className="h-3.5 w-3.5" />
                          <span>{unavailable ? "Unavailable" : "Add to Cart"}</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onNavigate(`/foods/${food.id}`)}
                        className="mt-3 inline-flex items-center gap-1.5 self-start text-xs font-semibold text-[#6E1916] transition-colors duration-200 hover:text-[#2A0808]"
                      >
                        <span>View Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </section>

      {/* =========================================================
          FOOTER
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
            <button
              onClick={() => onNavigate("/")}
              className="transition-colors duration-200 hover:text-[#E5B84B]"
            >
              Home
            </button>
            <button
              onClick={() => onNavigate("/menu")}
              className="transition-colors duration-200 hover:text-[#E5B84B]"
            >
              Menu
            </button>
            <button
              onClick={() => onNavigate("/login")}
              className="transition-colors duration-200 hover:text-[#E5B84B]"
            >
              Login
            </button>
            <button
              onClick={() => onNavigate("/register")}
              className="transition-colors duration-200 hover:text-[#E5B84B]"
            >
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
