// src/components/cart/CartHeader.jsx
// Page heading — "Your Selection" + "Your Shopping Cart" + subtitle
// Props: নেই (static)

import React from "react";

export default function CartHeader() {
  return (
    <div className="mb-10">
      <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B88625]">
        <span className="h-px w-8 bg-[#D4A843]" />
        Your Selection
      </div>

      <h1
        className="text-3xl font-bold sm:text-4xl"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        Your Shopping Cart
      </h1>

      <p className="mt-2 text-sm text-[#6B4E46]">
        Review your selected dishes before proceeding to checkout.
      </p>
    </div>
  );
}