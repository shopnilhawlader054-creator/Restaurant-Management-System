// src/components/orders/OrderItemsList.jsx
import React from "react";

export default function OrderItemsList({ items = [], maxVisible = 3 }) {
  if (!items.length) return null;

  const visible = items.slice(0, maxVisible);
  const remaining = items.length - maxVisible;

  return (
    <div className="flex flex-wrap gap-3">
      {visible.map((item, index) => (
        <div
          key={item.food ?? item.food_id ?? index}
          className="flex min-w-0 items-center gap-3 rounded-2xl bg-[#FAF3E8] p-2.5"
        >
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#561412] to-[#2A0808] text-2xl">
            {item.food_image_url ? (
              <img
                src={item.food_image_url}
                alt={item.food_name}
                onLoad={() => console.log('Loaded:', item.food_image_url)}
                onError={(e) => console.error('Failed:', e.currentTarget.src)}
                className="h-full w-full object-cover"
              />
            ) : (
              <span>🍽️</span>
            )}
          </div>
          <div className="max-w-[130px]">
            <p className="truncate text-xs font-bold text-[#3B0D0C]">
              {item.food_name}
            </p>
            <p className="mt-1 text-[11px] text-[#9B8276]">
              Qty: {item.quantity}
            </p>
          </div>
        </div>
      ))}

      {remaining > 0 && (
        <div className="flex h-[74px] items-center justify-center rounded-2xl bg-[#F5EAD7] px-4 text-xs font-bold text-[#6E1916]">
          +{remaining} more
        </div>
      )}
    </div>
  );
}