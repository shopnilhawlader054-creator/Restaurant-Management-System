import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Crown,
  LayoutDashboard,
  Utensils,
  Flame,
  ClipboardList,
  Users,
  Table2,
  CreditCard,
  LogOut,
  Menu as MenuIcon,
  X,
  Home,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { authService } from "../../services/authService";

/* ---------------------------------------------------------
   Nav items → /admin/* routes (match your <Route> tree)
--------------------------------------------------------- */
const NAV_ITEMS = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/categories", label: "Categories", icon: Flame },
  { to: "/admin/foods", label: "Foods", icon: Utensils },
  { to: "/admin/tables", label: "Tables", icon: Table2 },
  { to: "/admin/customers", label: "Customers", icon: Users },
  { to: "/admin/orders", label: "Orders", icon: ClipboardList },
  { to: "/admin/payments", label: "Payments", icon: CreditCard },
];

export default function AdminNavbar() {
  const { auth, refreshAuthState } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const user = auth?.user || null;
  const adminName = user?.username || user?.first_name || "Admin";

  const navLinkClasses = ({ isActive }) =>
    `flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
      isActive
        ? "bg-[#E5B84B]/15 text-[#E5B84B] ring-1 ring-[#E5B84B]/40"
        : "text-[#FAF3E8]/85 hover:bg-[#E5B84B]/10 hover:text-[#E5B84B]"
    }`;

  const handleLogout = async () => {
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

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5B84B]/30 bg-gradient-to-r from-[#230606] via-[#3B0D0C] to-[#230606] text-[#FAF3E8] shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        {/* Brand */}
        <Link
          to="/admin"
          className="flex items-center gap-3 text-left transition hover:opacity-95"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#E5B84B] bg-[#4A1110] text-[#E5B84B] shadow-inner">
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
              Admin Panel
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1.5 xl:flex">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={navLinkClasses}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          {/* Admin chip */}
          <span className="hidden items-center gap-1.5 rounded-full bg-[#E5B84B]/15 px-3 py-1.5 text-xs font-semibold text-[#F5CD67] sm:flex">
            <LayoutDashboard className="h-3.5 w-3.5" />
            {adminName}
          </span>

          {/* Home */}
          <Link
            to="/"
            className="hidden items-center gap-1.5 rounded-full border border-[#E5B84B]/50 px-3.5 py-2 text-xs font-semibold text-[#FAF3E8] transition hover:bg-[#4A1110] sm:flex"
          >
            <Home className="h-3.5 w-3.5" />
            Home
          </Link>

          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-1.5 rounded-full bg-[#E5B84B] px-3.5 py-2 text-xs font-bold text-[#2A0808] transition hover:bg-[#f0c75e]"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Logout</span>
          </button>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5B84B]/40 text-[#E5B84B] transition hover:bg-[#4A1110] xl:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <MenuIcon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5B84B]/20 bg-[#2B0606]/95 px-5 pb-4 pt-3 xl:hidden">
          <nav className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? "bg-[#E5B84B]/15 text-[#E5B84B] ring-1 ring-[#E5B84B]/40"
                        : "text-[#FAF3E8]/85 hover:bg-[#E5B84B]/10 hover:text-[#E5B84B]"
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              );
            })}

            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center gap-2 rounded-xl border border-[#E5B84B]/40 px-3.5 py-2.5 text-sm font-semibold text-[#FAF3E8] transition hover:bg-[#4A1110]"
            >
              <Home className="h-4 w-4" />
              Back to Home
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}