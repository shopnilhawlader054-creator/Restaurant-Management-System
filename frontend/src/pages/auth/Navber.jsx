import React from "react";
import { Link, NavLink } from "react-router-dom";
import { Crown } from "lucide-react";

export default function Navbar() {
  const navLinkClasses = ({ isActive }) =>
    isActive
      ? "border-b-2 border-[#E5B84B] pb-1 font-semibold text-[#E5B84B] transition"
      : "pb-1 text-[#FAF3E8]/90 transition hover:text-[#E5B84B]";

  return (
    <header className="relative z-20 border-b border-[#E5B84B]/30 bg-gradient-to-r from-[#240505] via-[#3A0909] to-[#240505] text-[#FAF3E8] shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        {/* Brand Logo -> Home Link */}
        <Link
          to="/"
          className="flex items-center gap-3 text-left transition hover:opacity-95"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#E5B84B] bg-[#3A0909] text-[#E5B84B] shadow-inner">
            <Crown className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span
              className="block text-xl font-bold tracking-wide text-[#F3CA63]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              RestoFlow
            </span>
            <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.28em] text-[#EBD7B7]">
              Smart Dining &amp; Kitchen
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center gap-4 text-sm font-medium sm:gap-6">
          <NavLink to="/" end className={navLinkClasses}>
            Home
          </NavLink>

          <NavLink to="/menu" className={navLinkClasses}>
            Menu
          </NavLink>

          <NavLink to="/login" className={navLinkClasses}>
            Login
          </NavLink>

          <NavLink
            to="/register"
            className="rounded-full bg-[#E5B84B] px-4 py-2 text-xs font-bold text-[#2A0808] shadow transition hover:bg-[#f0c75e]"
          >
            Register
          </NavLink>
        </nav>
      </div>
    </header>
  );
}