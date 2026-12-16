
import React from "react";
import { UserPlus, Loader2 } from "lucide-react";

export default function Button({
  loading,
  disabled = false,
  children = "Register Account",
}) {
  return (
    <button
      type="submit"
      disabled={loading || disabled}
      className="
        flex w-full items-center justify-center gap-2.5
        rounded-xl border border-[#E5B84B]/60
        bg-gradient-to-b from-[#5A1110] to-[#340707]
        px-6 py-3.5 text-sm font-bold text-[#FAF3E8]
        shadow-[0_8px_20px_rgba(52,7,7,0.28)]
        transition hover:from-[#6B1513] hover:to-[#420A09]
        disabled:cursor-not-allowed disabled:opacity-60
      "
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin text-[#E5B84B]" />
          Creating Account...
        </>
      ) : (
        <>
          <UserPlus className="h-4 w-4 text-[#E5B84B]" />
          {children}
        </>
      )}
    </button>
  );
}
