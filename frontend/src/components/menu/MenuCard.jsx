// src/components/menu/MenuCard.jsx
// Food card — image + info + quantity stepper + Add to Cart (active)
// Props:
//   food            (object)   — { id, name, description, price, oldPrice, rating, image, is_available, category }
//   quantity        (number)   — current quantity (default 1)
//   onQuantityChange (function) — (foodId, value) => ...
//   onAddToCart     (function) — (food, quantity) => ...
//   adding          (boolean)  — POST চলছে (spinner)

import React from "react";
import { Star, Minus, Plus, ShoppingCart, ArrowRight, Loader2 } from "lucide-react";
import MenuImage from "./MenuImage";

export default function MenuCard({
  productDetails,
  food,
  quantity = 1,
  onQuantityChange,
  onAddToCart,
  adding = false,
}) {
  const unavailable = !food.is_available;

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E6D5BC] bg-white shadow-md transition duration-300 ease-out hover:-translate-y-1 hover:border-[#E5B84B] hover:shadow-xl ${
        unavailable ? "opacity-80" : ""
      }`}
    >
      {/* Image + unavailable badge */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#2A0808]">
        <MenuImage food={food} />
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
            className="text-lg font-bold leading-snug text-[#2A0808]"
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
            ${Number(food.price).toFixed(2)}
          </span>
          {food.oldPrice && (
            <span className="text-xs text-[#9A8178] line-through">
              ${Number(food.oldPrice).toFixed(2)}
            </span>
          )}
        </div>

        {/* Actions — active */}
        <div className="mt-4 flex items-center gap-3 border-t border-[#E6D5BC] pt-4">
          {/* Quantity stepper — active */}
          <div
            className={`flex items-center gap-2 rounded-full border border-[#E6D5BC] bg-[#FAF3E8] px-2 py-1 ${
              unavailable ? "opacity-50" : ""
            }`}
          >
            <button
              type="button"
              disabled={unavailable || quantity <= 1}
              onClick={() => onQuantityChange?.(food.id, quantity - 1)}
              aria-label="Decrease quantity"
              className="flex h-6 w-6 items-center justify-center rounded-full text-[#3B0D0C] transition hover:bg-[#E5B84B]/30 disabled:opacity-40"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[18px] text-center text-xs font-bold text-[#2A0808]">
              {quantity}
            </span>
            <button
              type="button"
              disabled={unavailable}
              onClick={() => onQuantityChange?.(food.id, quantity + 1)}
              aria-label="Increase quantity"
              className="flex h-6 w-6 items-center justify-center rounded-full text-[#3B0D0C] transition hover:bg-[#E5B84B]/30 disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Add to Cart — active */}
          <button
            type="button"
            disabled={unavailable || adding}
            onClick={() => onAddToCart?.(food, quantity)}
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E5B84B] px-4 py-2 text-xs font-bold text-[#2A0808] shadow transition duration-200 ease-out hover:bg-[#f3cb65] active:scale-95 disabled:cursor-not-allowed disabled:bg-[#E6D5BC] disabled:text-[#9A8178] disabled:shadow-none"
          >
            {adding ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <ShoppingCart className="h-3.5 w-3.5" />
            )}
            <span>
              {unavailable
                ? "Unavailable"
                : adding
                ? "Adding..."
                : "Add to Cart"}
            </span>
          </button>
        </div>

        {/* View Details — static (এখনো কাজ করবে না) */}
        <button
          type="button"
          onClick={() => productDetails(food.id)}
          className="mt-3 inline-flex cursor-default items-center gap-1.5 self-start text-xs font-semibold text-[#6E1916] opacity-70"
        >
          <span>View Details</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}