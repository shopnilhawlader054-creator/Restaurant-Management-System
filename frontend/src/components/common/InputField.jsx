
import React from "react";
import { AlertCircle } from "lucide-react";

export default function InputField({
  id,
  name,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  icon: Icon,
  error,
  disabled = false,
  rightElement,
  autoComplete,
}) {
  const inputClass = `
    w-full rounded-xl border bg-white py-3 pl-10 pr-4
    text-sm text-[#2B0707]
    placeholder-[#8E7D74]
    shadow-[inset_0_1px_2px_rgba(43,7,7,0.04)]
    outline-none transition focus:ring-2
    ${
      error
        ? "border-[#B3261E] focus:border-[#B3261E] focus:ring-[#B3261E]/25"
        : "border-[#DFCBB0] focus:border-[#561412] focus:ring-[#E5B84B]/30"
    }
    ${rightElement ? "pr-11" : ""}
  `;

  return (
    <div>
      <label
        htmlFor={id}
        className="flex items-center gap-1.5 text-xs font-bold text-[#2B0707]"
      >
        {Icon && <Icon className="h-3.5 w-3.5" />}
        {label}
      </label>

      <div className="relative mt-1.5">

        {Icon && (
          <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F5E56]" />
        )}

        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          autoComplete={autoComplete}
          className={inputClass}
        />

        {rightElement && (
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
            {rightElement}
          </div>
        )}
      </div>

      {error && (
        <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-[#B3261E]">
          <AlertCircle className="h-3 w-3 shrink-0" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

