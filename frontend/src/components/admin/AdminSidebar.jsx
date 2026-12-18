import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Crown,
  LayoutDashboard,
  Flame,
  Utensils,
  Table2,
  ClipboardList,
  CreditCard,
  Users,
  Globe,
  X,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

/* ---------------------------------------------------------
   Nav items → /admin/* routes
--------------------------------------------------------- */
const NAV_ITEMS = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/categories", label: "Categories", icon: Flame },
  { to: "/admin/foods", label: "Foods", icon: Utensils },
  { to: "/admin/tables", label: "Tables", icon: Table2 },
  { to: "/admin/orders", label: "Orders", icon: ClipboardList },
  { to: "/admin/payments", label: "Payments", icon: CreditCard },
  { to: "/admin/customers", label: "Customers", icon: Users },
];

export default function AdminSidebar({ mobileOpen = false, onClose }) {
  const { auth } = useAuth();
  const navigate = useNavigate();

  const adminName =
    auth?.user?.username || auth?.user?.first_name || "Admin";

  const navLinkClasses = ({ isActive }) =>
    `group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-200 ${
      isActive
        ? "bg-[#E5B84B]/15 text-[#E5B84B] ring-1 ring-[#E5B84B]/40"
        : "text-[#EBD7B7] hover:bg-[#E5B84B]/10 hover:text-[#E5B84B]"
    }`;

  const handleViewWebsite = () => {
    onClose?.();
    navigate("/");
  };

  return (
    <>
      {/* =========================================================
          MOBILE DRAWER OVERLAY
      ========================================================= */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => onClose?.()}
        />
      )}

      {/* =========================================================
          SIDEBAR (desktop: fixed left | mobile: slide-in drawer)
      ========================================================= */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-64 flex-col border-r border-[#E5B84B]/30 bg-gradient-to-b from-[#230606] via-[#3B0D0C] to-[#230606] text-[#FAF3E8] shadow-2xl transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* ---------- Brand / Logo ---------- */}
        <div className="flex items-center justify-between px-5 py-4">
          <Link
            to="/admin"
            onClick={() => onClose?.()}
            className="flex items-center gap-3 text-left transition hover:opacity-95"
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

          {/* Close button (mobile only) */}
          <button
            type="button"
            onClick={() => onClose?.()}
            aria-label="Close sidebar"
            className="rounded-lg p-1.5 text-[#EBD7B7] transition hover:bg-[#4A1110] hover:text-[#E5B84B] lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* ---------- Admin chip ---------- */}
        <div className="px-5 py-3">
          <div className="flex items-center gap-2 rounded-xl border border-[#E5B84B]/25 bg-[#E5B84B]/10 px-3 py-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#E5B84B]/20 text-[#E5B84B]">
              <LayoutDashboard className="h-3.5 w-3.5" />
            </div>
            <div className="leading-tight">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#EBD7B7]">
                Signed in as
              </p>
              <p className="text-xs font-bold text-[#F3CA63]">{adminName}</p>
            </div>
          </div>
        </div>

        {/* ---------- Navigation ---------- */}
        <nav className="flex-1 overflow-y-auto px-3 py-2">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={() => onClose?.()}
                    className={navLinkClasses}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* ---------- View Website Link (bottom) ---------- */}
        <div className="border-t border-[#E5B84B]/20 p-3">
          <button
            type="button"
            onClick={handleViewWebsite}
            className="flex w-full items-center gap-3 rounded-xl border border-[#E5B84B]/30 bg-[#FAF3E8]/5 px-3.5 py-2.5 text-sm font-semibold text-[#FAF3E8] transition hover:border-[#E5B84B] hover:bg-[#E5B84B]/10"
          >
            <Globe className="h-4 w-4 shrink-0 text-[#E5B84B]" />
            <span>View Website</span>
            <span className="ml-auto text-[10px] text-[#B69B84]">↗</span>
          </button>

          <p className="mt-3 text-center text-[10px] text-[#B69B84]">
            © {new Date().getFullYear()} RestoFlow Admin
          </p>
        </div>
      </aside>
    </>
  );
}