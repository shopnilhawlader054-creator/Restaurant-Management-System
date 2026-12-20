// src/components/common/LoadingState.jsx
import React from "react";
import { Loader2 } from "lucide-react";

export default function LoadingState({
  message = "Loading...",
  className = "",
}) {
  return (
    <div
      className={`mt-12 flex items-center justify-center text-[#6B4E46] ${className}`}
    >
      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
      {message}
    </div>
  );
}