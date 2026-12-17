import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  Star,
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
} from "lucide-react";

/* =========================================================
   ANIMATION LAYER (no extra libraries)
========================================================= */
const ANIMATION_CSS = `
  @keyframes mr-fade-in { from { opacity: 0; } to { opacity: 1; } }
  @keyframes mr-slide-up {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes mr-hero-zoom { from { transform: scale(1); } to { transform: scale(1.08); } }

  .mr-nav-in   { animation: mr-fade-in 500ms ease-out both; }
  .mr-title-in { animation: mr-slide-up 600ms ease-out 100ms both; }
  .mr-desc-in  { animation: mr-fade-in 600ms ease-out 350ms both; }
  .mr-hero-img { animation: mr-hero-zoom 10s ease-out forwards; }

  .mr-rv {
    opacity: 0;
    transition-property: opacity, transform;
    transition-timing-function: ease-out;
  }
  .mr-rv-up   { transform: translateY(20px); }
  .mr-rv-left { transform: translateX(-32px); }
  .mr-rv-fade { transform: none; }
  .mr-rv.mr-visible { opacity: 1; transform: none; }

  @media (max-width: 767px) {
    .mr-rv-up, .mr-rv-left { transform: none; }
    .mr-hero-img { animation: none; }
    .mr-title-in { animation-name: mr-fade-in; }
  }

  @media (prefers-reduced-motion: reduce) {
    .mr-nav-in, .mr-title-in, .mr-desc-in,
    .mr-hero-img { animation: none !important; }
    .mr-rv {
      opacity: 1 !important;
      transform: none !important;
      transition: none !important;
    }
  }
`;

function Reveal({
  children,
  variant = "up",
  delay = 0,
  duration = 500,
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
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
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
   MOCK DATA
========================================================= */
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

/* =========================================================
   MAIN COMPONENT
========================================================= */
export default function Home({
  user = null,
  cartCount = 2,
  onNavigate = (path) => console.log("Navigate to:", path),
  onLogout,
}) {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const visibleFoods = useMemo(() => {
    return INITIAL_FOODS.filter((food) => {
      if (!food.is_available) return false;
      if (selectedCategory === "all") return true;
      return food.category === selectedCategory;
    });
  }, [selectedCategory]);

  return (
    <div
      className="text-[#2A0808] selection:bg-[#E5B84B] selection:text-[#2A0808]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      <style>{ANIMATION_CSS}</style>

      {/* =========================================================
          1. HERO SECTION
      ========================================================= */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#230606] via-[#3B0D0C] to-[#561412] text-[#FAF3E8]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full border border-[#E5B84B]/20" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-[440px] w-[440px] rounded-full border border-[#E5B84B]/15" />

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-24 pt-10 lg:grid-cols-12 lg:px-10 lg:pb-28 lg:pt-14">
          {/* Left Typography */}
          <div className="lg:col-span-6">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5B84B]/30 bg-[#4A1110]/70 px-3.5 py-1 text-xs font-medium tracking-wider text-[#E5B84B]">
              <Sparkles className="h-3.5 w-3.5" />
              ROYAL CULINARY HERITAGE
            </span>
            <h1
              className="mr-title-in text-4xl font-bold leading-[1.12] tracking-tight text-[#FAF3E8] sm:text-5xl lg:text-6xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Authentic <br />
              Mughlai <br />
              Flavours <br />
              <span className="text-[#E5B84B]">Start Here.</span>
            </h1>
            <p className="mr-desc-in mt-6 max-w-md text-base leading-relaxed text-[#E2CEB5]">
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
              <div className="h-full w-full overflow-hidden rounded-full">
                <img
                  src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=900&q=85"
                  alt="Royal Mughlai Biryani Feast"
                  className="mr-hero-img h-full w-full rounded-full object-cover"
                />
              </div>
            </div>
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

        <div className="relative h-6 w-full bg-[#FAF3E8]" />
      </header>

      {/* =========================================================
          2. BROWSE BY CATEGORY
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

        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {INITIAL_CATEGORIES.map((cat) => {
            const IconComponent = cat.icon;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`group flex flex-col items-center justify-center rounded-2xl border p-5 transition-all ease-out hover:-translate-y-1 hover:border-[#E5B84B] hover:shadow-lg ${
                  isActive
                    ? "border-[#E5B84B] bg-[#561412] text-[#FAF3E8] shadow-lg ring-2 ring-[#E5B84B]/60"
                    : "border-[#E6D5BC] bg-white/80 text-[#3B0D0C] hover:bg-white"
                }`}
                style={{ transitionDuration: "250ms" }}
              >
                <div
                  className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl transition-colors ease-out ${
                    isActive
                      ? "bg-[#E5B84B]/25 text-[#E5B84B]"
                      : "bg-[#FAF3E8] text-[#6E1916] group-hover:bg-[#E5B84B]/20"
                  }`}
                  style={{ transitionDuration: "250ms" }}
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
          3. SIGNATURE DISHES
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <Reveal duration={400} className="text-center">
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
        </Reveal>

        <div className="relative mt-14">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visibleFoods.slice(0, 3).map((food, index) => {
              return (
                <Reveal
                  key={food.id}
                  duration={400}
                  delay={index * 100}
                  className="h-full"
                >
                  <div className="group relative flex h-full flex-col justify-between rounded-3xl bg-[#4E1210] p-6 text-[#FAF3E8] shadow-xl transition-transform duration-300 hover:-translate-y-1">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="max-w-[45%]">
                          <h3
                            onClick={() => onNavigate(`/foods/${food.id}`)}
                            className="cursor-pointer text-xl font-bold leading-snug text-[#FAF3E8] transition-colors duration-200 hover:text-[#E5B84B]"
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

                        <div className="-mt-10 h-24 w-24 shrink-0 rotate-6 overflow-hidden rounded-2xl border-2 border-[#E5B84B] bg-[#2A0808] shadow-lg">
                          <img
                            src={food.image}
                            alt={food.name}
                            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                          />
                        </div>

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

                      <p className="mt-4 text-xs leading-relaxed text-[#E8D7C5]">
                        {food.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#FAF3E8]/15 pt-4">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/foods/${food.id}`)}
                        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E5B84B] px-4 py-2.5 text-xs font-bold text-[#2A0808] shadow transition duration-200 ease-out hover:bg-[#f3cb65] active:scale-95"
                      >
                        <span>View Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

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
          4. LEGACY OF MUGHLAI CUISINE
      ========================================================= */}
      <section
        id="story"
        className="border-y border-[#E6D5BC] bg-[#F5EAD7]/70 py-16"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-4">
            <Reveal variant="left" duration={600}>
              <div className="overflow-hidden rounded-3xl border-2 border-[#E5B84B]/50 shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=700&q=80"
                  alt="Traditional Brass Handi Biryani"
                  className="h-72 w-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <Reveal duration={500} delay={100}>
              <h2
                className="text-3xl font-bold leading-tight text-[#2A0808]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                The Legacy of <br />
                Mughlai Cuisine
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5E433B]">
                A rich culinary tradition born in royal kitchens, known for its
                bold flavours, aromatic whole spices, saffron infusions, and
                slow-cooked perfection passed down across generations.
              </p>
            </Reveal>
          </div>

          <div className="space-y-5 lg:col-span-4">
            <Reveal duration={500} delay={100}>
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
            </Reveal>

            <Reveal duration={500} delay={200}>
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
            </Reveal>

            <Reveal duration={500} delay={300}>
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
            </Reveal>
          </div>
        </div>
      </section>

      {/* =========================================================
          5. CUSTOMER REVIEWS
      ========================================================= */}
      <section id="reviews" className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <Reveal duration={400} className="text-center">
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
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <Reveal duration={450} delay={0}>
            <div className="h-48 overflow-hidden rounded-3xl shadow-md">
              <img
                src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
                alt="Guest biryani dish"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal duration={450} delay={100} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-3xl bg-[#4E1210] p-6 text-[#FAF3E8] shadow-md">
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
          </Reveal>

          <Reveal duration={450} delay={200} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-[#E6D5BC] bg-white p-6 text-[#2A0808] shadow-md">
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
          </Reveal>

          <Reveal duration={450} delay={0} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-[#E6D5BC] bg-white p-6 text-[#2A0808] shadow-md">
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
          </Reveal>

          <Reveal duration={450} delay={100}>
            <div className="h-48 overflow-hidden rounded-3xl shadow-md">
              <img
                src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80"
                alt="Royal curry bowl"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal duration={450} delay={200} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-3xl bg-[#4E1210] p-6 text-[#FAF3E8] shadow-md">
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
          </Reveal>
        </div>
      </section>
    </div>
  );
}