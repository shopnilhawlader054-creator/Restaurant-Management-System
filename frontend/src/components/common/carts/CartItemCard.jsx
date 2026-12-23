// src/components/cart/CartItemCard.jsx
// একটি cart item card
// Props:
//   item            (object)   — { id, food_id, food_name, food_price, food_image, image, quantity, is_available, subtotal }
//   quantity        (string|number) — input value (quantities[item.id] ?? item.quantity)
//   onQuantityChange (function) — (itemId, value) => ...
//   onQuantityBlur  (function) — (item) => ...
//   onQuantityKeyDown (function) — (e, item) => ...
//   onRemove        (function) — (item) => ...
//   updating        (boolean)  — PATCH চলছে (spinner)
//   removing        (boolean)  — DELETE চলছে (spinner)

import React from "react";
import { Trash2, Loader2 } from "lucide-react";

export default function CartItemCard({
  item,
  quantity,
  onQuantityChange,
  onQuantityBlur,
  onQuantityKeyDown,
  onRemove,
  updating,
  removing,
  imageSrc,
}) {



return (
  <div className="group rounded-3xl border border-[#E6D5BC] bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-5">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      {/* Food Image (fallback icon) */}
      <div className="flex h-36 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#561412] to-[#2A0808] text-[#E5B84B]/70 sm:h-28 sm:w-28">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={item.food_name}
              onError={(e) => {
                e.currentTarget.style.display = "none";
                const fallback = e.currentTarget.nextElementSibling;
                if (fallback) fallback.style.display = "inline";
              }}
              className="h-full w-full object-cover"
            />
          ) : null}
          <span
            style={{ display: imageSrc ? "none" : "inline" }}
            className="text-4xl"
          >
            🍽️
          </span>
        </div>

        {/* Food Information */}
        <div className="min-w-0 flex-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#B88625]">
            {item.food_name}
          </span>

          <h3
            className="mt-1 text-lg font-bold text-[#2A0808]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {item.food_name}
          </h3>

          <p className="mt-1 text-sm text-[#8B6B5E]">
            ${Number(item.food_price).toFixed(2)} / item
          </p>

          {/* Quantity Input */}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <label
              htmlFor={`quantity-${item.id}`}
              className="text-xs font-semibold text-[#6B4E46]"
            >
              Quantity
            </label>

            <input
              id={`quantity-${item.id}`}
              type="number"
              min="1"
              step="1"
              value={quantity}
              onChange={(e) => onQuantityChange(item.id, e.target.value)}
              onBlur={() => onQuantityBlur(item)}
              onKeyDown={(e) => onQuantityKeyDown(e, item)}
              disabled={updating}
              className="h-9 w-20 rounded-lg border border-[#E6D5BC] bg-[#FAF3E8] px-3 text-center text-sm font-bold text-[#2A0808] outline-none transition focus:border-[#D4A843] focus:ring-2 focus:ring-[#E5B84B]/20 disabled:opacity-50"
            />

            {updating && (
              <Loader2 className="h-4 w-4 animate-spin text-[#B88625]" />
            )}
          </div>
        </div>

        {/* Price & Delete */}
        <div className="flex items-center justify-between gap-4 border-t border-[#E6D5BC] pt-3 sm:min-w-[125px] sm:flex-col sm:items-end sm:justify-center sm:border-0 sm:pt-0">
          <div className="text-left sm:text-right">
            <p className="text-[10px] uppercase tracking-wider text-[#8B6B5E]">
              Item Total
            </p>
            <p className="mt-1 text-xl font-extrabold text-[#561412]">
              ${Number(item.subtotal).toFixed(2)}
            </p>
          </div>

          <button
            onClick={() => onRemove(item)}
            disabled={removing}
            aria-label={`Remove ${item.food_name}`}
            title="Remove item"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-red-100 bg-red-50 text-red-500 transition duration-200 hover:border-red-300 hover:bg-red-100 hover:text-red-700 disabled:opacity-50"
          >
            {removing ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}