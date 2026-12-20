// src/components/common/Modal.jsx
// Modal wrapper — সব modal-এ reusable
// Props:
//   open       (boolean) — modal খোলা/বন্ধ
//   title      (string)  — modal হেডলাইন
//   onClose    (function) — X বাটন ক্লিক
//   maxWidth   (string)  — modal প্রস্থ (default "max-w-lg")
//   children   (ReactNode) — modal-এর ভিতরের content

import React from "react";
import { X } from "lucide-react";

export default function Modal({
  open,
  title,
  onClose,
  maxWidth = "max-w-lg",
  children,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        className={`max-h-[90vh] w-full ${maxWidth} overflow-y-auto rounded-3xl border border-[#E6D5BC] bg-[#FCF5E8] p-6 shadow-2xl`}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h3
            className="text-xl font-bold text-[#2A0808]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {title}
          </h3>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#6B4E46] hover:bg-[#FAF3E8]"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        {children}
      </div>
    </div>
  );
}