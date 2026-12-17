import React, { useState, useMemo, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import {
  Crown,
  Utensils,
  Flame,
  Users,
  ClipboardList,
  DollarSign,
  TrendingUp,
  Calendar,
  ArrowRight,
  Plus,
  LayoutDashboard,
  ChefHat,
  Clock,
  CheckCircle2,
  XCircle,
  Loader2,
  Star,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { dashboardService } from "../../services/dashboardService";

/* =========================================================
   HELPERS
========================================================= */
const statusStyles = {
  PENDING: "bg-[#E5B84B]/15 text-[#E5B84B] border-[#E5B84B]/40",
  PREPARING: "bg-[#F5CD67]/15 text-[#F5CD67] border-[#F5CD67]/40",
  COMPLETED: "bg-[#7DD3A8]/15 text-[#7DD3A8] border-[#7DD3A8]/40",
  CANCELLED: "bg-[#B3261E]/15 text-[#FCA5A5] border-[#B3261E]/40",
};

const StatusBadge = ({ status }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
      statusStyles[status] || "bg-white/10 text-[#FAF3E8] border-white/20"
    }`}
  >
    {status === "COMPLETED" && <CheckCircle2 className="h-3 w-3" />}
    {status === "CANCELLED" && <XCircle className="h-3 w-3" />}
    {status === "PENDING" && <Clock className="h-3 w-3" />}
    {status === "PREPARING" && <Loader2 className="h-3 w-3 animate-spin" />}
    {status}
  </span>
);

/* =========================================================
   REVEAL WRAPPER
========================================================= */
function Reveal({ children, delay = 0, duration = 400, className = "" }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      } ${className}`}
      style={{ transitionDuration: `${duration}ms`, transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* =========================================================
   MAIN COMPONENT
========================================================= */
export default function AdminDashboard({ adminName = "Admin" }) {
  const navigate = useNavigate();

  // API states
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

  // Chart selection
  const [selectedDay, setSelectedDay] = useState("Sun");

  /* ---------- Fetch dashboard stats ---------- */
  const fetchStats = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await dashboardService.getStats();
      setStats(res.data);
      setLastUpdated(new Date());
    } catch (err) {
      const data = err?.response?.data;
      setError(
        data?.detail ||
          err?.message ||
          "Failed to load dashboard data. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  /* ---------- Derived stats for cards ---------- */
  const statCards = useMemo(() => {
    if (!stats) return [];
    return [
      {
        label: "Total Foods",
        value: stats.total_foods ?? 0,
        icon: Utensils,
        trend: "Available in menu",
        color: "text-[#E5B84B]",
        bg: "bg-[#E5B84B]/15",
      },
      {
        label: "Categories",
        value: stats.total_categories ?? 0,
        icon: Flame,
        trend: "Menu categories",
        color: "text-[#F5CD67]",
        bg: "bg-[#F5CD67]/15",
      },
      {
        label: "Customers",
        value: stats.total_customers ?? 0,
        icon: Users,
        trend: "Registered customers",
        color: "text-[#7DD3A8]",
        bg: "bg-[#7DD3A8]/15",
      },
      {
        label: "Total Orders",
        value: stats.total_orders ?? 0,
        icon: ClipboardList,
        trend: "All time orders",
        color: "text-[#E5B84B]",
        bg: "bg-[#E5B84B]/15",
      },
      {
        label: "Today's Orders",
        value: stats.todays_orders ?? 0,
        icon: Calendar,
        trend: "Live today",
        color: "text-[#7DD3A8]",
        bg: "bg-[#7DD3A8]/15",
      },
      {
        label: "Total Sales",
        value: Number(stats.total_sales ?? 0),
        icon: DollarSign,
        trend: "Completed orders only",
        color: "text-[#E5B84B]",
        bg: "bg-[#E5B84B]/15",
        prefix: "$",
      },
    ];
  }, [stats]);

  /* ---------- Recent orders from API ---------- */
  const recentOrders = stats?.recent_orders || [];

  /* ---------- Order status breakdown (from recent_orders) ---------- */
  const statusBreakdown = useMemo(() => {
    const counts = { PENDING: 0, PREPARING: 0, COMPLETED: 0, CANCELLED: 0 };
    recentOrders.forEach((o) => {
      if (counts[o.status] !== undefined) counts[o.status] += 1;
    });
    return [
      { status: "PENDING", count: counts.PENDING, color: "bg-[#E5B84B]" },
      { status: "PREPARING", count: counts.PREPARING, color: "bg-[#F5CD67]" },
      { status: "COMPLETED", count: counts.COMPLETED, color: "bg-[#7DD3A8]" },
      { status: "CANCELLED", count: counts.CANCELLED, color: "bg-[#B3261E]" },
    ];
  }, [recentOrders]);

  const totalStatusCount = statusBreakdown.reduce((a, b) => a + b.count, 0);

  return (
    <div className="relative">
      {/* =========================================================
          HERO
      ========================================================= */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#230606] via-[#3B0D0C] to-[#561412] text-[#FAF3E8]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-[400px] w-[400px] rounded-full border border-[#E5B84B]/20" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-[320px] w-[320px] rounded-full border border-[#E5B84B]/15" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-14">
          <Reveal>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5B84B]/30 bg-[#4A1110]/70 px-3.5 py-1 text-xs font-medium tracking-wider text-[#E5B84B]">
              <LayoutDashboard className="h-3.5 w-3.5" />
              ADMIN OVERVIEW
            </span>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1
                  className="text-3xl font-bold leading-tight text-[#FAF3E8] sm:text-4xl lg:text-5xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Welcome back,{" "}
                  <span className="text-[#E5B84B]">{adminName}</span>!
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#E2CEB5]">
                  Here's a quick overview of your restaurant's performance today.
                </p>
              </div>

              <button
                onClick={fetchStats}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-full bg-[#E5B84B] px-5 py-2.5 text-sm font-bold text-[#2A0808] shadow-xl transition hover:bg-[#f2ca63] disabled:opacity-60"
              >
                <RefreshCw
                  className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
                />
                Refresh
              </button>
            </div>

            {lastUpdated && !loading && (
              <p className="mt-3 text-[11px] text-[#B69B84]">
                Last updated: {lastUpdated.toLocaleTimeString()}
              </p>
            )}
          </Reveal>
        </div>

        <div className="relative h-6 w-full bg-[#FAF3E8]">
          <div className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#FAF3E8] bg-[#561412] text-[#E5B84B]">
            <Star className="h-4 w-4 fill-[#E5B84B]" />
          </div>
        </div>
      </header>

      {/* =========================================================
          ERROR BANNER
      ========================================================= */}
      {error && !loading && (
        <section className="mx-auto max-w-7xl px-6 pt-6 lg:px-10">
          <div className="flex items-center justify-between gap-3 rounded-xl border border-[#8C2420]/35 bg-[#F7E8D0] px-4 py-3 text-sm text-[#6E1916]">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </div>
            <button
              onClick={fetchStats}
              className="rounded-full bg-[#561412] px-3 py-1.5 text-xs font-bold text-[#FAF3E8] hover:bg-[#3B0D0C]"
            >
              Retry
            </button>
          </div>
        </section>
      )}

      {/* =========================================================
          STATS CARDS
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 pt-12 lg:px-10">
        {loading && !stats ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-[148px] animate-pulse rounded-3xl border border-[#E6D5BC] bg-white/70"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {statCards.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Reveal key={stat.label} delay={index * 60} duration={400}>
                  <div className="group relative rounded-3xl border border-[#E6D5BC] bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-[#E5B84B] hover:shadow-xl">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6B4E46]">
                          {stat.label}
                        </p>
                        <p className="mt-2 text-3xl font-extrabold text-[#2A0808]">
                          {stat.prefix && (
                            <span className="text-xl text-[#6B4E46]">
                              {stat.prefix}
                            </span>
                          )}
                          {stat.value.toLocaleString(undefined, {
                            minimumFractionDigits:
                              stat.prefix === "$" ? 2 : 0,
                            maximumFractionDigits: 2,
                          })}
                        </p>
                        <p className="mt-1.5 text-xs font-medium text-[#7DD3A8]">
                          {stat.trend}
                        </p>
                      </div>
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${stat.bg} ${stat.color} transition-transform duration-300 group-hover:scale-110`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </section>

      {/* =========================================================
          SALES OVERVIEW + ORDER STATUS BREAKDOWN
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Sales Chart */}
          <Reveal className="lg:col-span-8" duration={500}>
            <div className="h-full rounded-3xl border border-[#E6D5BC] bg-white p-6 shadow-md">
              <div className="flex items-start justify-between">
                <div>
                  <h3
                    className="text-xl font-bold text-[#2A0808]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Sales Overview
                  </h3>
                  <p className="mt-1 text-xs text-[#6B4E46]">
                    Total completed sales
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7DD3A8]/15 px-3 py-1.5 text-xs font-semibold text-[#7DD3A8]">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Completed
                </span>
              </div>

              <div className="mt-8 flex flex-col items-center justify-center rounded-2xl bg-[#FAF3E8] py-10">
                <span className="text-xs uppercase tracking-wider text-[#6B4E46]">
                  Total Sales
                </span>
                <span className="mt-2 text-5xl font-extrabold text-[#561412]">
                  ${Number(stats?.total_sales ?? 0).toFixed(2)}
                </span>
                <span className="mt-2 text-xs text-[#6B4E46]">
                  From {stats?.total_orders ?? 0} total orders
                </span>
              </div>

              <p className="mt-4 text-center text-[11px] text-[#6B4E46]">
                Daily breakdown will appear once the backend adds a time-series
                endpoint.
              </p>
            </div>
          </Reveal>

          {/* Order Status Breakdown */}
          <Reveal className="lg:col-span-4" delay={100} duration={500}>
            <div className="h-full rounded-3xl border border-[#E6D5BC] bg-white p-6 shadow-md">
              <h3
                className="text-xl font-bold text-[#2A0808]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Order Status
              </h3>
              <p className="mt-1 text-xs text-[#6B4E46]">
                Based on recent orders
              </p>

              {totalStatusCount === 0 ? (
                <div className="mt-8 flex h-40 items-center justify-center rounded-2xl bg-[#FAF3E8] text-sm text-[#6B4E46]">
                  No recent orders
                </div>
              ) : (
                <>
                  <div className="mt-6 flex items-center justify-center">
                    <div
                      className="relative flex h-36 w-36 items-center justify-center rounded-full"
                      style={{
                        background: `conic-gradient(
                          #E5B84B 0% ${(statusBreakdown[0].count / totalStatusCount) * 100}%,
                          #F5CD67 ${(statusBreakdown[0].count / totalStatusCount) * 100}% ${((statusBreakdown[0].count + statusBreakdown[1].count) / totalStatusCount) * 100}%,
                          #7DD3A8 ${((statusBreakdown[0].count + statusBreakdown[1].count) / totalStatusCount) * 100}% ${((statusBreakdown[0].count + statusBreakdown[1].count + statusBreakdown[2].count) / totalStatusCount) * 100}%,
                          #B3261E ${((statusBreakdown[0].count + statusBreakdown[1].count + statusBreakdown[2].count) / totalStatusCount) * 100}% 100%
                        )`,
                      }}
                    >
                      <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white">
                        <span className="text-2xl font-extrabold text-[#2A0808]">
                          {totalStatusCount}
                        </span>
                        <span className="text-[10px] uppercase tracking-wider text-[#6B4E46]">
                          Total
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-3">
                    {statusBreakdown.map((s) => (
                      <div
                        key={s.status}
                        className="flex items-center justify-between text-xs"
                      >
                        <div className="flex items-center gap-2">
                          <span className={`h-3 w-3 rounded-full ${s.color}`} />
                          <span className="font-semibold text-[#2A0808]">
                            {s.status}
                          </span>
                        </div>
                        <span className="font-bold text-[#6B4E46]">
                          {s.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================================
          RECENT ORDERS TABLE
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 pb-12 lg:px-10">
        <Reveal duration={500}>
          <div className="overflow-hidden rounded-3xl border border-[#E6D5BC] bg-white shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6D5BC] px-6 py-5">
              <div>
                <h3
                  className="text-xl font-bold text-[#2A0808]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Recent Orders
                </h3>
                <p className="mt-1 text-xs text-[#6B4E46]">
                  Latest orders from your customers
                </p>
              </div>
              <button
                onClick={() => navigate("/admin/orders")}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#561412] px-4 py-2 text-xs font-bold text-[#FAF3E8] transition hover:bg-[#3B0D0C]"
              >
                View All
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {loading && !stats ? (
              <div className="flex items-center justify-center p-10 text-[#6B4E46]">
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Loading recent orders...
              </div>
            ) : recentOrders.length === 0 ? (
              <div className="p-10 text-center text-sm text-[#6B4E46]">
                No orders yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E6D5BC] text-[10px] uppercase tracking-wider text-[#6B4E46]">
                      <th className="px-6 py-3 font-semibold">Order ID</th>
                      <th className="px-6 py-3 font-semibold">Customer</th>
                      <th className="px-6 py-3 font-semibold">Items</th>
                      <th className="px-6 py-3 font-semibold">Total</th>
                      <th className="px-6 py-3 font-semibold">Status</th>
                      <th className="px-6 py-3 font-semibold">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map((order) => (
                      <tr
                        key={order.id || order.order_number}
                        className="border-b border-[#E6D5BC]/60 transition-colors hover:bg-[#FAF3E8]"
                      >
                        <td className="px-6 py-4 font-mono text-xs font-semibold text-[#561412]">
                          {order.order_number || `#${order.id}`}
                        </td>
                        <td className="px-6 py-4 font-semibold text-[#2A0808]">
                          {order.customer_username || order.customer || "—"}
                        </td>
                        <td className="px-6 py-4 text-[#6B4E46]">
                          {order.items_count ?? order.items?.length ?? "—"}
                        </td>
                        <td className="px-6 py-4 font-bold text-[#2A0808]">
                          ${Number(order.total_amount ?? 0).toFixed(2)}
                        </td>
                        <td className="px-6 py-4">
                          <StatusBadge status={order.status} />
                        </td>
                        <td className="px-6 py-4 text-xs text-[#6B4E46]">
                          {order.created_at
                            ? new Date(order.created_at).toLocaleString()
                            : "—"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </Reveal>
      </section>

      {/* =========================================================
          QUICK ACTIONS
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-10">
        <Reveal duration={500}>
          <div className="rounded-3xl bg-gradient-to-br from-[#4E1210] to-[#2B0606] p-6 text-[#FAF3E8] shadow-xl">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E5B84B]/20 text-[#E5B84B]">
                <ChefHat className="h-5 w-5" />
              </div>
              <h3
                className="text-xl font-bold text-[#FAF3E8]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Quick Actions
              </h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#E2CEB5]">
              Jump into common admin tasks.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Add New Food", path: "/admin/foods", icon: Plus },
                { label: "Add Category", path: "/admin/categories", icon: Flame },
                { label: "Manage Orders", path: "/admin/orders", icon: ClipboardList },
                { label: "View Customers", path: "/admin/customers", icon: Users },
              ].map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.label}
                    onClick={() => navigate(action.path)}
                    className="group flex w-full items-center justify-between rounded-2xl border border-[#E5B84B]/30 bg-[#FAF3E8]/5 px-4 py-3 text-sm font-semibold text-[#FAF3E8] transition-all duration-200 hover:border-[#E5B84B] hover:bg-[#E5B84B]/10"
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-[#E5B84B]" />
                      {action.label}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#E5B84B] transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}