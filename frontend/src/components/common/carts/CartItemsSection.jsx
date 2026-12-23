// src/components/cart/CartItemsSection.jsx
// Section header + item list + "Continue Shopping"
// Props:
//   items              (array)    — cart.data.items
//   quantities         (object)   — { [itemId]: inputValue }
//   onQuantityChange   (function) — (itemId, value) => ...
//   onQuantityBlur     (function) — (item) => ...
//   onQuantityKeyDown  (function) — (e, item) => ...
//   onRemove           (function) — (item) => ...
//   updatingId         (number|null)
//   removingId         (number|null)
//   onContinueShopping (function) — () => navigate("/menu")

import React from "react";
import { ArrowLeft } from "lucide-react";
import CartItemCard from "./CartItemCard";


export default function CartItemsSection({
  clearCartLoading,
  clearCart,
  items,
  quantities,
  onQuantityChange,
  onQuantityBlur,
  onQuantityKeyDown,
  onRemove,
  updatingId,
  removingId,
  onContinueShopping,
}) {

  return (
    <section className="space-y-5 lg:col-span-8">
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">
          Cart Items
          <span className="ml-2 text-sm font-medium text-[#8B6B5E]">
            ({items.length} items)
          </span>
        </h2>

  
        <button
          type="button"
          disabled={clearCartLoading}
          onClick={() => clearCart()}
          className="text-xs font-semibold text-[#A52A2A] transition hover:underline"
        >
          {clearCartLoading ? "Clearing..." : "Clear Cart"}
        </button>
      </div>

      {/* Item cards */}
      {items.map((item) => (
        <CartItemCard
          key={item.id}
          item={item}
          imageSrc={item.food_image_url} // Assuming you added food_image_url in the serializer
          quantity={quantities[item.id] ?? item.quantity}
          onQuantityChange={onQuantityChange}
          onQuantityBlur={onQuantityBlur}
          onQuantityKeyDown={onQuantityKeyDown}
          onRemove={onRemove}
          updating={updatingId === item.id}
          removing={removingId === item.id}
        />
      ))}

      {/* Continue Shopping */}
      <button
        type="button"
        onClick={onContinueShopping}
        className="inline-flex items-center gap-2 pt-3 text-sm font-bold text-[#6E1916] transition hover:text-[#B88625]"
      >
        <ArrowLeft className="h-4 w-4" />
        Continue Shopping
      </button>
    </section>
  );
}