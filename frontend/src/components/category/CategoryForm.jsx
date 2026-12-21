// src/components/category/CategoryForm.jsx
// Create/Edit form — শুধু category-এর জন্য
// Props:
//   initialName  (string)   — edit-এ পুরনো নাম
//   submitting   (boolean)  — saving state
//   error        (string)   — formError
//   onSubmit     (function) — ({ name }) => parent-এর handleSave
//   onCancel     (function) — modal বন্ধ

import React, { useState, useEffect } from "react";
import { AlertCircle, Loader2 } from "lucide-react";

export default function CategoryForm({
  initialName = "",
  submitting,
  error,
  onSubmit,
  onCancel,
}) {
  const [name, setName] = useState(initialName);
  const [localError, setLocalError] = useState("");

  useEffect(() => {
    setName(initialName);
    setLocalError("");
  }, [initialName]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setLocalError("Category name is required.");
      return;
    }
    setLocalError("");
    onSubmit({ name: trimmed }); // parent-এর handleSave({ name })
  };

  const shownError = localError || error;

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
      <div>
        <label className="text-xs font-bold text-[#2B0707]">
          Category Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (localError) setLocalError("");
          }}
          placeholder="e.g. Biryani"
          autoFocus
          disabled={submitting}
          className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm outline-none transition focus:ring-2 ${
            shownError
              ? "border-[#B3261E] focus:border-[#B3261E] focus:ring-[#B3261E]/25"
              : "border-[#DFCBB0] focus:border-[#561412] focus:ring-[#E5B84B]/30"
          }`}
        />
        {shownError && (
          <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-[#B3261E]">
            <AlertCircle className="h-3 w-3" /> {shownError}
          </p>
        )}
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={submitting}
          className="rounded-full border border-[#DFCBB0] px-4 py-2 text-xs font-semibold text-[#6B4E46] hover:bg-[#FAF3E8] disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#561412] px-4 py-2 text-xs font-bold text-[#FAF3E8] hover:bg-[#3B0D0C] disabled:opacity-50"
        >
          {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          {submitting ? "Saving..." : "Save"}
        </button>
      </div>
    </form>
  );
}