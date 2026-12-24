// src/components/shared/CartActionBar.jsx
import React from "react";
import { Minus, Plus, ShoppingCart, Loader2 } from "lucide-react";

export default function CartActionBar({
  quantity ,
  disabled ,
  adding ,
  onQuantityChange,
  onAddToCart,
}) {
  return (
    <div className="mt-4 flex items-center gap-3 border-t border-[#E6D5BC] pt-4">
      <div
        className={`flex items-center gap-2 rounded-full border border-[#E6D5BC] bg-[#FAF3E8] px-2 py-1 ${
          disabled ? "opacity-50" : ""
        }`}
      >
        <button
          type="button"
          disabled={disabled || adding || quantity <= 1}
          onClick={() => onQuantityChange?.(quantity - 1)}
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
          disabled={disabled || adding}
          onClick={() => onQuantityChange?.(quantity + 1)}
          aria-label="Increase quantity"
          className="flex h-6 w-6 items-center justify-center rounded-full text-[#3B0D0C] transition hover:bg-[#E5B84B]/30 disabled:opacity-40"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>

      <button
        type="button"
        disabled={disabled || adding}
        onClick={() => onAddToCart?.(quantity)}
        className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#E5B84B] px-4 py-2 text-xs font-bold text-[#2A0808] shadow transition duration-200 ease-out hover:bg-[#f3cb65] active:scale-95 disabled:cursor-not-allowed disabled:bg-[#E6D5BC] disabled:text-[#9A8178] disabled:shadow-none"
      >
        {adding ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <ShoppingCart className="h-3.5 w-3.5" />
        )}
        <span>
          {disabled ? "Unavailable" : adding ? "Adding..." : "Add to Cart"}
        </span>
      </button>
    </div>
  );
}