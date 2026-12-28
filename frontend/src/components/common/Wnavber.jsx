// src/components/common/Wnavbar.jsx
import React, { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Crown,
  LogOut,
  User,
  ShoppingCart,
  ClipboardList,
  ShieldCheck,
  Menu,
  X,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Wnavbar() {
  const { auth, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isAuthenticated = Boolean(auth?.isAuthenticated);
  const user = auth?.user;
  const isAdmin = user?.role?.toUpperCase() === "ADMIN";

  const formattedUsername = user?.username
    ? user.username.charAt(0).toUpperCase() + user.username.slice(1)
    : "";

  useEffect(() => {
    console.log("Updated Auth State:", auth);
    console.log("Updated User:", auth?.user);
  }, [auth]);

  // মোবাইল মেনু বন্ধ (রুট পরিবর্তন হলে)
  useEffect(() => {
    setMobileOpen(false);
  }, [auth?.isAuthenticated]);

  function logouts() {
    logout();
    navigate("/login");
  }

  const navLinkClasses = ({ isActive }) =>
    isActive
      ? "border-b-2 border-[#E5B84B] pb-1 font-semibold text-[#E5B84B] transition"
      : "pb-1 text-[#FAF3E8]/90 transition hover:text-[#E5B84B]";

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5B84B]/30 bg-gradient-to-r from-[#240505] via-[#3A0909] to-[#240505] text-[#FAF3E8] shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-3.5 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2.5 text-left transition hover:opacity-95 sm:gap-3"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#E5B84B] bg-[#3A0909] text-[#E5B84B] shadow-inner sm:h-11 sm:w-11">
            <Crown className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div className="min-w-0 leading-tight">
            <span
              className="block truncate text-base font-bold tracking-wide text-[#F3CA63] sm:text-xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              RestoFlow
            </span>
            <span className="mt-0.5 hidden text-[9px] font-medium uppercase tracking-[0.22em] text-[#EBD7B7] sm:block sm:text-[10px] sm:tracking-[0.28em]">
              Smart Dining &amp; Kitchen
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          <NavLink to="/" end className={navLinkClasses}>
            Home
          </NavLink>

          {isAuthenticated && (
            <NavLink to="/menu" className={navLinkClasses}>
              Menu
            </NavLink>
          )}

          <div className="ml-2 flex items-center gap-3">
            {isAuthenticated ? (
              <>
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="flex items-center gap-1.5 rounded-full border border-[#E5B84B] bg-[#4A1110] px-3.5 py-2 text-xs font-bold text-[#F3CA63] transition hover:bg-[#5d1615]"
                  >
                    <ShieldCheck className="h-4 w-4 text-[#E5B84B]" />
                    <span>Admin</span>
                  </Link>
                )}

                <Link
                  to="/cart"
                  className="relative flex items-center gap-2 rounded-full border border-[#E5B84B]/50 bg-[#4A1110] px-3.5 py-2 text-xs font-semibold text-[#FAF3E8] transition hover:border-[#E5B84B]"
                >
                  <ShoppingCart className="h-4 w-4 text-[#E5B84B]" />
                  <span>Cart</span>
                </Link>

                <Link
                  to="/orders"
                  className="flex items-center gap-2 rounded-full border border-[#E5B84B]/50 bg-[#4A1110] px-3.5 py-2 text-xs font-semibold text-[#FAF3E8] transition hover:border-[#E5B84B]"
                >
                  <ClipboardList className="h-4 w-4 text-[#E5B84B]" />
                  <span>Orders</span>
                </Link>

                {formattedUsername && (
                  <span className="flex items-center gap-1.5 rounded-full bg-[#E5B84B]/15 px-3 py-1.5 text-xs font-semibold text-[#F3CA63]">
                    <User className="h-3.5 w-3.5" />
                    {formattedUsername}
                  </span>
                )}

                <button
                  type="button"
                  onClick={logouts}
                  className="flex items-center gap-1.5 rounded-full bg-[#E5B84B] px-3.5 py-2 text-xs font-bold text-[#2A0808] transition hover:bg-[#f0c75e]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-full px-4 py-2 text-xs font-semibold text-[#FAF3E8] transition hover:text-[#E5B84B]"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="rounded-full bg-[#E5B84B] px-4 py-2 text-xs font-bold text-[#2A0808] shadow transition hover:bg-[#f0c75e]"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((p) => !p)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5B84B]/40 text-[#E5B84B] transition hover:bg-[#4A1110] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-[#E5B84B]/20 bg-[#240505] md:hidden">
          <div className="mx-auto max-w-7xl px-4 py-4">
            <nav className="flex flex-col gap-1 text-sm font-medium">
              <NavLink
                to="/"
                end
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 transition ${
                    isActive
                      ? "bg-[#E5B84B]/15 font-semibold text-[#E5B84B]"
                      : "text-[#FAF3E8]/90 hover:bg-[#4A1110]"
                  }`
                }
              >
                Home
              </NavLink>

              {isAuthenticated && (
                <NavLink
                  to="/menu"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 transition ${
                      isActive
                        ? "bg-[#E5B84B]/15 font-semibold text-[#E5B84B]"
                        : "text-[#FAF3E8]/90 hover:bg-[#4A1110]"
                    }`
                  }
                >
                  Menu
                </NavLink>
              )}

              {isAuthenticated ? (
                <>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-[#F3CA63] transition hover:bg-[#4A1110]"
                    >
                      <ShieldCheck className="h-4 w-4 text-[#E5B84B]" />
                      Admin
                    </Link>
                  )}

                  <Link
                    to="/cart"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-[#FAF3E8]/90 transition hover:bg-[#4A1110]"
                  >
                    <ShoppingCart className="h-4 w-4 text-[#E5B84B]" />
                    Cart
                  </Link>

                  <Link
                    to="/orders"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-[#FAF3E8]/90 transition hover:bg-[#4A1110]"
                  >
                    <ClipboardList className="h-4 w-4 text-[#E5B84B]" />
                    Orders
                  </Link>

                  {formattedUsername && (
                    <div className="mt-1 flex items-center gap-2 px-3 py-2 text-xs text-[#F3CA63]">
                      <User className="h-3.5 w-3.5" />
                      {formattedUsername}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      logouts();
                    }}
                    className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#E5B84B] px-4 py-2.5 text-xs font-bold text-[#2A0808] transition hover:bg-[#f0c75e]"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-[#FAF3E8]/90 transition hover:bg-[#4A1110]"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    className="mt-2 rounded-full bg-[#E5B84B] px-4 py-2.5 text-center text-xs font-bold text-[#2A0808] transition hover:bg-[#f0c75e]"
                  >
                    Register
                  </Link>
                </>
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}