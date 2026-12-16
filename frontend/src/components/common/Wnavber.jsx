import React, { useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { authService } from "../../services/authService";
import {
  Crown,
  LogOut,
  User,
  ShoppingCart,
  ClipboardList,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Wnavbar() {
  const { auth, refreshAuthState } = useAuth();
  const navigate = useNavigate();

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
  console.log("Current Auth:", auth);

  const navLinkClasses = ({ isActive }) =>
    isActive
      ? "border-b-2 border-[#E5B84B] pb-1 font-semibold text-[#E5B84B] transition"
      : "pb-1 text-[#FAF3E8]/90 transition hover:text-[#E5B84B]";

  const logout = async () => {
    try {
      if (auth.refresh) {
        await authService.logout({ refresh: auth.refresh });
      }
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      localStorage.clear();
      sessionStorage.clear();
      refreshAuthState();
    }
    navigate("/login");
  };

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

          {/* Logged-in only links */}
          {isAuthenticated && (
            <>
              <NavLink to="/menu" className={navLinkClasses}>
                Menu
              </NavLink>
              <NavLink to="/orders" className={navLinkClasses}>
                Orders
              </NavLink>
            </>
          )}

          {/* Right-side actions */}
          <div className="ml-2 flex items-center gap-3">
            {isAuthenticated ? (
              <>
                {/* Admin Button (শুধু ADMIN হলে দেখাবে) */}
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="flex items-center gap-1.5 rounded-full border border-[#E5B84B] bg-[#4A1110] px-3.5 py-2 text-xs font-bold text-[#F3CA63] transition hover:bg-[#5d1615]"
                  >
                    <ShieldCheck className="h-4 w-4 text-[#E5B84B]" />
                    <span className="hidden sm:inline">Admin</span>
                  </Link>
                )}

                {/* Cart */}
                <Link
                  to="/cart"
                  className="relative flex items-center gap-2 rounded-full border border-[#E5B84B]/50 bg-[#4A1110] px-3.5 py-2 text-xs font-semibold text-[#FAF3E8] transition hover:border-[#E5B84B]"
                >
                  <ShoppingCart className="h-4 w-4 text-[#E5B84B]" />
                  <span className="hidden sm:inline">Cart</span>
                </Link>

                {/* Orders */}
                <Link
                  to="/orders"
                  className="flex items-center gap-2 rounded-full border border-[#E5B84B]/50 bg-[#4A1110] px-3.5 py-2 text-xs font-semibold text-[#FAF3E8] transition hover:border-[#E5B84B]"
                >
                  <ClipboardList className="h-4 w-4 text-[#E5B84B]" />
                  <span className="hidden sm:inline">Orders</span>
                </Link>

                {/* User chip */}
                {formattedUsername && (
                  <span className="hidden items-center gap-1.5 rounded-full bg-[#E5B84B]/15 px-3 py-1.5 text-xs font-semibold text-[#F3CA63] sm:flex">
                    <User className="h-3.5 w-3.5" />
                    {formattedUsername}
                  </span>
                )}

                {/* Logout */}
                <button
                  type="button"
                  onClick={logout}
                  className="flex items-center gap-1.5 rounded-full bg-[#E5B84B] px-3.5 py-2 text-xs font-bold text-[#2A0808] transition hover:bg-[#f0c75e]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </>
            ) : (
              /* Guest: Login + Register CTA */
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
      </div>
    </header>
  );
}