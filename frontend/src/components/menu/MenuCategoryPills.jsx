// src/components/menu/MenuCategory.jsx
// Category pills — horizontal scroll
// Props:
//   categories          (array)    — pills (All Menu + API categories)
//   selectedCategory    (string)   — active category id
//   onCategoryChange    (function) — (id) => setSelectedCategory

import React from "react";
import {
  Utensils,
  Flame,
  Soup,
  Croissant,
  IceCream,
  GlassWater,
} from "lucide-react";

const CATEGORY_ICON = {
  1: Flame,
  2: Utensils,
  3: Soup,
  4: Croissant,
  5: IceCream,
  6: GlassWater,
};

export default function MenuCategory({
  categories,
  selectedCategory,
  onCategoryChange,
}) {
  return (
    <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
      {categories.map((cat) => {
        const IconComponent =
          cat.id === "all" ? Utensils : CATEGORY_ICON[cat.id] || Utensils;
        const isActive = selectedCategory === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.id)}
            aria-pressed={isActive}
            className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold tracking-wide transition-colors duration-200 ease-out ${
              isActive
                ? "border-[#E5B84B] bg-[#561412] text-[#FAF3E8] shadow-md ring-2 ring-[#E5B84B]/50"
                : "border-[#E6D5BC] bg-white/80 text-[#3B0D0C] hover:border-[#E5B84B] hover:bg-white"
            }`}
          >
            <IconComponent
              className={`h-4 w-4 ${
                isActive ? "text-[#E5B84B]" : "text-[#6E1916]"
              }`}
            />
            <span>{cat.name}</span>
          </button>
        );
      })}
    </div>
  );
}