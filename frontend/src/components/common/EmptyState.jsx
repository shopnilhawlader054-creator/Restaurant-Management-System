// src/components/common/EmptyState.jsx
// Empty list UI — সব empty state-এ reusable
// Props:
//   icon         (LucideIcon) — উপরের আইকন
//   message      (string)     — empty message
//   actionLabel  (string)     — বাটনের টেক্সট (ঐচ্ছিক)
//   onAction     (function)   — বাটন ক্লিক (ঐচ্ছিক)

import React from "react";

export default function EmptyState({
  icon: Icon,
  message,
  actionLabel,
  onAction,
}) {
  return (
    <div className="mt-12 rounded-3xl border border-dashed border-[#E6D5BC] bg-white/60 p-10 text-center">
      {Icon && <Icon className="mx-auto h-10 w-10 text-[#E5B84B]" />}
      <p className="mt-3 text-sm text-[#6B4E46]">{message}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#561412] px-5 py-2.5 text-sm font-bold text-[#FAF3E8] transition hover:bg-[#3B0D0C]"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}