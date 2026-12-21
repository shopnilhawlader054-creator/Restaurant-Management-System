// src/components/menu/MenuToast.jsx
// Toast notification (fixed bottom-right)
// Props:
//   message  (string) — toast text (empty হলে দেখাবে না)

import React from "react";

export default function MenuToast({ message }) {
  if (!message) return null;

  return (
    <div
      role="status"
      className="fixed bottom-6 right-6 z-50 rounded-full border border-[#E5B84B] bg-[#3B0D0C] px-5 py-3 text-sm font-medium text-[#FAF3E8] shadow-2xl"
    >
      {message}
    </div>
  );
}