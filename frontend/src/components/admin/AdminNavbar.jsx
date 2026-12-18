import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Crown,
  Menu as MenuIcon,
  X,
  User,
  LogOut,
  Globe,
  ChevronDown,
  LayoutDashboard,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { authService } from "../../services/authService";

export default function AdminNavbar({ onToggleSidebar }) {
  const { auth, refreshAuthState } = useAuth();
  const navigate = useNavigate();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const adminName =
    auth?.user?.username || auth?.user?.first_name || "Admin";
  const adminEmail = auth?.user?.email || "";

  /* ---------- Close dropdown on outside click ---------- */
  useEffect(() => {
    if (!dropdownOpen) return;
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownOpen]);

  /* ---------- Close dropdown on Escape ---------- */
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, []);

  /* ---------- Logout ---------- */
  const handleLogout = async () => {
    setDropdownOpen(false);
    try {
      const refresh =
        auth?.refresh ||
        localStorage.getItem("refresh_token") ||
        sessionStorage.getItem("refresh_token");

      if (refresh) {
        await authService.logout({ refresh });
      }
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      try {
        localStorage.clear();
        sessionStorage.clear();
      } catch (_) {}
      try {
        if (typeof refreshAuthState === "function") refreshAuthState();
      } catch (_) {}
      navigate("/login", { replace: true });
    }
  };

  /* ---------- View Website ---------- */
  const handleViewWebsite = () => {
    setDropdownOpen(false);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5B84B]/30 bg-gradient-to-r from-[#230606] via-[#3B0D0C] to-[#230606] text-[#FAF3E8] shadow-md">
      <div className="flex items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* =========================================================
            LEFT: Hamburger + Brand
        ========================================================= */}
        <div className="flex items-center gap-3">
          {/* Hamburger (mobile + desktop toggle if needed) */}
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label="Toggle sidebar"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5B84B]/40 text-[#E5B84B] transition hover:bg-[#4A1110] lg:hidden"
          >
            <MenuIcon className="h-5 w-5" />
          </button>

          {/* Brand */}
          <Link
            to="/admin"
            className="flex items-center lg:hidden gap-3 text-left transition hover:opacity-95"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#E5B84B] bg-[#4A1110] text-[#E5B84B]">
              <Crown className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <span
                className="block text-lg font-bold tracking-wide text-[#F3CA63]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                RestoFlow
              </span>
              <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.25em] text-[#EBD7B7]">
                Admin Panel
              </span>
            </div>
          </Link>
        </div>

        {/* =========================================================
            RIGHT: Quick actions + Profile dropdown
        ========================================================= */}
        <div className="flex items-center gap-2">
          {/* View Website (desktop only, quick link) */}
          <button
            type="button"
            onClick={handleViewWebsite}
            className="hidden items-center gap-1.5 rounded-full border border-[#E5B84B]/40 px-3.5 py-2 text-xs font-semibold text-[#FAF3E8] transition hover:border-[#E5B84B] hover:bg-[#4A1110] sm:flex"
          >
            <Globe className="h-3.5 w-3.5 text-[#E5B84B]" />
            View Website
          </button>

          {/* Profile dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={dropdownOpen}
              className="flex items-center gap-2 rounded-full border border-[#E5B84B]/40 bg-[#4A1110] px-2 py-1.5 text-xs font-semibold text-[#FAF3E8] transition hover:border-[#E5B84B] sm:px-3"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E5B84B]/20 text-[#E5B84B]">
                <User className="h-4 w-4" />
              </span>
              <span className="hidden max-w-[120px] truncate sm:inline">
                {adminName}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-[#E5B84B] transition-transform duration-200 ${
                  dropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* =========================================================
                DROPDOWN MENU
            ========================================================= */}
            {dropdownOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-64 origin-top-right overflow-hidden rounded-2xl border border-[#E5B84B]/40 bg-gradient-to-br from-[#3B0D0C] to-[#230606] text-[#FAF3E8] shadow-2xl"
              >
                {/* Profile header */}
                <div className="border-b border-[#E5B84B]/20 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5B84B]/40 bg-[#E5B84B]/15 text-[#E5B84B]">
                      <User className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-[#F3CA63]">
                        {adminName}
                      </p>
                      {adminEmail && (
                        <p className="truncate text-[11px] text-[#EBD7B7]">
                          {adminEmail}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#E5B84B]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#E5B84B]">
                    <LayoutDashboard className="h-3 w-3" />
                    Admin
                  </span>
                </div>

                {/* Menu items */}
                <div className="p-1.5">
                  <button
                    type="button"
                    onClick={handleViewWebsite}
                    role="menuitem"
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#FAF3E8] transition hover:bg-[#E5B84B]/10 hover:text-[#E5B84B]"
                  >
                    <Globe className="h-4 w-4 text-[#E5B84B]" />
                    View Website
                  </button>

                  <button
                    type="button"
                    onClick={handleLogout}
                    role="menuitem"
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-[#FAF3E8] transition hover:bg-[#B3261E]/20 hover:text-[#FCA5A5]"
                  >
                    <LogOut className="h-4 w-4 text-[#FCA5A5]" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}