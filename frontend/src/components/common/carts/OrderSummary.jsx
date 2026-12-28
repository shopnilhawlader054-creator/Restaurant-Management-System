// src/components/cart/OrderSummary.jsx
// Subtotal, Total, action button, Security
// Props:
//   subtotal      (string|number)
//   total         (string|number)
//   buttonLabel   (string)   — ডিফল্ট "Proceed to Checkout"
//   onButtonClick (function) — না দিলে navigate("/checkout")
//   disabled      (boolean)  — ডিফল্ট false

import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ShieldCheck, Tag } from "lucide-react";

export default function OrderSummary({
  subtotal,
  total,
  buttonLabel = "Proceed to Checkout",
  onButtonClick,
  disabled = false,
}) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (disabled) return;
    if (onButtonClick) {
      onButtonClick();
    } else {
      navigate("/checkout");
    }
  };

  return (
    <aside className="lg:sticky lg:top-6 lg:col-span-4">
      <div className="overflow-hidden rounded-3xl bg-[#4E1210] text-[#FAF3E8] shadow-xl">
        {/* Summary Header */}
        <div className="border-b border-[#FAF3E8]/15 px-6 py-6">
          <h2
            className="text-xl font-bold"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Order Summary
          </h2>
          <p className="mt-1 text-xs text-[#E2CEB5]">
            Your delicious meal is almost ready!
          </p>
        </div>

        <div className="space-y-5 p-6">
          {/* Price Details */}
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-[#E2CEB5]">Subtotal</span>
              <span className="font-semibold">
                ${Number(subtotal).toFixed(2)}
              </span>
            </div>
          </div>

          <div className="border-t border-dashed border-[#FAF3E8]/30" />

          {/* Grand Total */}
          <div className="flex items-center justify-between">
            <span className="font-semibold">Total Amount</span>
            <span className="text-2xl font-extrabold text-[#E5B84B]">
              ${Number(total).toFixed(2)}
            </span>
          </div>

          {/* Action Button */}
          <button
            type="button"
            onClick={handleClick}
            disabled={disabled}
            className={`flex w-full items-center justify-center gap-2 rounded-full bg-[#E5B84B] px-5 py-4 text-sm font-extrabold text-[#2A0808] shadow-lg transition duration-300 ${
              disabled
                ? "cursor-not-allowed opacity-50"
                : "hover:bg-[#f2ca63] active:scale-95"
            }`}
          >
            {buttonLabel}
            <ArrowRight className="h-4 w-4" />
          </button>

          {/* Security Info */}
          <div className="flex items-center justify-center gap-2 pt-2 text-xs text-[#E2CEB5]">
            <ShieldCheck className="h-4 w-4 text-[#E5B84B]" />
            Secure &amp; Easy Ordering
          </div>
        </div>
      </div>

      {/* Promo Note */}
      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#E6D5BC] bg-white p-4">
        <Tag className="h-5 w-5 shrink-0 text-[#B88625]" />
        <div>
          <h3 className="text-xs font-bold text-[#2A0808]">
            Freshly Prepared
          </h3>
          <p className="mt-1 text-[11px] leading-relaxed text-[#8B6B5E]">
            Every dish is prepared with care using fresh ingredients.
          </p>
        </div>
      </div>
    </aside>
  );
}