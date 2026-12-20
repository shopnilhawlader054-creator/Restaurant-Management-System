// src/components/common/ErrorBanner.jsx
// Fetch error banner — সব management পেজে reusable
// Props: message (string), className (string)

import React from "react";
import { AlertCircle } from "lucide-react";

export default function ErrorBanner({ message, className = "" }) {
  if (!message) return null;
  return (
    <div
      className={`flex items-center gap-2 rounded-xl border border-[#8C2420]/35 bg-[#F7E8D0] px-4 py-3 text-sm text-[#6E1916] ${className}`}
    >
      <AlertCircle className="h-4 w-4 shrink-0" />
      <span>{message}</span>
    </div>
  );
}