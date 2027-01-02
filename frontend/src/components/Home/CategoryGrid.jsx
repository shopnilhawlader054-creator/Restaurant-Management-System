// src/components/home/CategoryGrid.jsx
import React from "react";
import {
  ArrowRight,
  Utensils,
  Flame,
  Soup,
  Fish,
  Salad,
  Sandwich,
} from "lucide-react";

const CATEGORY_ICON_MAP = {
  "Main Course": Flame,
  Appetizers: Utensils,
  Soups: Soup,
  "Sushi & Rolls": Fish,
  "Salads & Bowls": Salad,
  Burgers: Sandwich,
};

const getCategoryIcon = (name) => CATEGORY_ICON_MAP[name] || Utensils;

export default function CategoryGrid({
  categories = [],
  selectedCategory,
  onSelect,
  onNavigate,
}) {
  return (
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
        {categories.map((cat) => {
          const IconComponent = getCategoryIcon(cat.name);
          const isActive = String(selectedCategory) === String(cat.id);

          return (
            <button
              key={cat.id}
              onClick={() => onSelect(cat.id)}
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
  );
}