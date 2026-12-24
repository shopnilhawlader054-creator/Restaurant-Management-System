// src/components/common/BackButton.jsx
import React from "react";
import { ArrowLeft } from "lucide-react";

export default function BackButton({ onNavigate }) {
  return (
    <button
      type="button"
      onClick={() => onNavigate("/menu")}
      className="mb-7 flex items-center gap-2 text-sm font-semibold text-[#6E1916] transition hover:text-[#B88625]"
    >
      <ArrowLeft size={17} />
      Back to Menu
    </button>
  );
}