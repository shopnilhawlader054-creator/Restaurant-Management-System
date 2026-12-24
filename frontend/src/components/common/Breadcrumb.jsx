// src/components/common/Breadcrumb.jsx
import React from "react";

export default function Breadcrumb({ foodName, onNavigate }) {
  return (
    <nav className="mb-6 flex flex-wrap items-center gap-3 text-sm">
      <button
        type="button"
        onClick={() => onNavigate("/")}
        className="text-[#8C7166] transition hover:text-[#6E1916]"
      >
        Home
      </button>

      <span className="text-[#C7B49E]">/</span>

      <button
        type="button"
        onClick={() => onNavigate("/menu")}
        className="text-[#8C7166] transition hover:text-[#6E1916]"
      >
        Menu
      </button>

      <span className="text-[#C7B49E]">/</span>

      <span className="font-semibold text-[#6E1916]">{foodName}</span>
    </nav>
  );
}