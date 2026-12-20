// src/components/common/ConfirmDialog.jsx
// Delete/Confirm dialog — সব delete confirmation-এ reusable
// Props:
//   open          (boolean)  — dialog খোলা/বন্ধ
//   title         (string)   — হেডলাইন (default "Delete?")
//   message       (string/ReactNode) — বর্ণনা
//   note          (string)   — ঐচ্ছিক নোট
//   confirmLabel  (string)   — confirm বাটন টেক্সট (default "Delete")
//   cancelLabel   (string)   — cancel বাটন টেক্সট (default "Cancel")
//   onConfirm     (function) — confirm ক্লিক
//   onClose       (function) — cancel/X ক্লিক
//   loading       (boolean)  — confirm চলাকালীন
//   error         (string)   — error message

import React from "react";
import { Trash2, AlertCircle, Loader2 } from "lucide-react";

export default function ConfirmDialog({
  open,
  title = "Delete?",
  message,
  note = "",
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  onConfirm,
  onClose,
  loading = false,
  error = "",
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-3xl border border-[#E6D5BC] bg-[#FCF5E8] p-6 shadow-2xl">
        {/* Icon + Title + Message */}
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#B3261E]/15 text-[#B3261E]">
            <Trash2 className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h3
              className="text-lg font-bold text-[#2A0808]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {title}
            </h3>
            <p className="mt-1 text-sm text-[#6B4E46]">{message}</p>
            {note && (
              <p className="mt-2 rounded-lg bg-[#F7E8D0] px-3 py-2 text-[11px] text-[#6E1916]">
                {note}
              </p>
            )}
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#8C2420]/35 bg-[#F7E8D0] px-3.5 py-2.5 text-xs font-medium text-[#6E1916]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Buttons */}
        <div className="mt-5 flex justify-end gap-2">
          <button
            onClick={onClose}
            disabled={loading}
            className="rounded-full border border-[#DFCBB0] px-4 py-2 text-xs font-semibold text-[#6B4E46] hover:bg-[#FAF3E8] disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#B3261E] px-4 py-2 text-xs font-bold text-[#FAF3E8] hover:bg-[#8C1D18] disabled:opacity-50"
          >
            {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            {loading ? "Deleting..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}