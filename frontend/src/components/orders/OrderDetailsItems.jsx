// src/components/orders/OrderDetailsItems.jsx
import React from "react";

export default function OrderDetailsItems({ items = [] }) {
  if (!items.length) return null;

  return (
    <div className="rounded-3xl border border-[#E6D5BC] bg-white p-6 shadow-sm">
      <p className="mb-5 text-xs font-bold uppercase tracking-wider text-[#B88625]">
        Order Items
      </p>

      <div className="space-y-4">
        {items.map((item, index) => (
          <div
            key={item.food ?? item.food_id ?? index}
            className="flex items-center gap-4 rounded-2xl bg-[#FAF3E8] p-3"
          >
            {/* Image */}
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#561412] to-[#2A0808] text-2xl">
              {item.food_image_url ? (
                <img
                  src={item.food_image_url}
                  alt={item.food_name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span>🍽️</span>
              )}
            </div>

            {/* Name + unit price */}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-[#3B0D0C]">
                {item.food_name}
              </p>
              <p className="mt-1 text-xs text-[#9B8276]">
                ${Number(item.unit_price).toFixed(2)} × {item.quantity}
              </p>
            </div>

            {/* Subtotal */}
            <p className="text-sm font-bold text-[#6E1916]">
              ${Number(item.subtotal).toFixed(2)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}