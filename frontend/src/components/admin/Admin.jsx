import React, { useState, useMemo } from "react";
import {
  Crown,
  Utensils,
  Flame,
  Soup,
  Croissant,
  IceCream,
  GlassWater,
  Users,
  ShoppingCart,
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
} from "lucide-react";

/* =========================================================
   DUMMY DATA (replace with API calls later)
========================================================= */
const STATS = [
  {
    label: "Total Foods",
    value: 24,
    icon: Utensils,
    trend: "+3 this week",
    color: "text-[#E5B84B]",
    bg: "bg-[#E5B84B]/15",
  },
  {
    label: "Categories",
    value: 6,
    icon: Flame,
    trend: "2 active",
    color: "text-[#F5CD67]",
    bg: "bg-[#F5CD67]/15",
  },
  {
    label: "Customers",
    value: 128,
    icon: Users,
    trend: "+12 this month",
    color: "text-[#7DD3A8]",
    bg: "bg-[#7DD3A8]/15",
  },
  {
    label: "Total Orders",
    value: 342,
    icon: ClipboardList,
    trend: "+18 today",
    color: "text-[#E5B84B]",
    bg: "bg-[#E5B84B]/15",
  },
  {
    label: "Today's Orders",
    value: 18,
    icon: Calendar,
    trend: "Live",
    color: "text-[#7DD3A8]",
    bg: "bg-[#7DD3A8]/15",
  },
  {
    label: "Total Sales",
    value: 8452.5,
    icon: DollarSign,
    trend: "+12.5% vs last week",
    color: "text-[#E5B84B]",
    bg: "bg-[#E5B84B]/15",
    prefix: "$",
  },
];

const RECENT_ORDERS = [
  {
    id: "ORD-20250115-0001",
    customer: "shopnil",
    items: 3,
    total: 34.97,
    status: "PENDING",
    payment: "CARD",
    time: "2 min ago",
  },
  {
    id: "ORD-20250115-0002",
    customer: "rahim",
    items: 2,
    total: 18.98,
    status: "PREPARING",
    payment: "CASH",
    time: "10 min ago",
  },
  {
    id: "ORD-20250115-0003",
    customer: "karim",
    items: 5,
    total: 52.45,
    status: "COMPLETED",
    payment: "CARD",
    time: "25 min ago",
  },
  {
    id: "ORD-20250115-0004",
    customer: "fatima",
    items: 1,
    total: 8.99,
    status: "CANCELLED",
    payment: "CASH",
    time: "40 min ago",
  },
  {
    id: "ORD-20250115-0005",
    customer: "sadia",
    items: 4,
    total: 41.96,
    status: "COMPLETED",
    payment: "CARD",
    time: "1 hr ago",
  },
];

const SALES_DATA = [
  { day: "Mon", value: 980 },
  { day: "Tue", value: 1240 },
  { day: "Wed", value: 1110 },
  { day: "Thu", value: 1460 },
  { day: "Fri", value: 1820 },
  { day: "Sat", value: 2160 },
  { day: "Sun", value: 1690 },
];

const STATUS_BREAKDOWN = [
  { status: "PENDING", count: 4, color: "bg-[#E5B84B]", text: "text-[#E5B84B]" },
  { status: "PREPARING", count: 3, color: "bg-[#F5CD67]", text: "text-[#F5CD67]" },
  { status: "COMPLETED", count: 9, color: "bg-[#7DD3A8]", text: "text-[#7DD3A8]" },
  { status: "CANCELLED", count: 2, color: "bg-[#B3261E]", text: "text-[#B3261E]" },
];

const TOP_DISHES = [
  { name: "Royal Seekh Kebab", orders: 42, revenue: 398.58 },
  { name: "Mughlai Chicken", orders: 38, revenue: 341.62 },
  { name: "Jeera Chawal", orders: 31, revenue: 185.69 },
  { name: "Palak Paneer", orders: 22, revenue: 175.78 },
];

/* =========================================================
   REVEAL WRAPPER (same as Home)
========================================================= */
function Reveal({ children, delay = 0, duration = 400, className = "" }) {
  const [visible, setVisible] = useState(false);
  const ref = React.useRef(null);

  React.useEffect(() => {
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
   MAIN COMPONENT
========================================================= */
export default function AdminDashboard({
  onNavigate = (path) => console.log("Navigate to:", path),
  adminName = "Admin",
}) {
  const [selectedDay, setSelectedDay] = useState("Sun");

  const maxSales = useMemo(
    () => Math.max(...SALES_DATA.map((d) => d.value)),
    []
  );
  const totalStatusCount = STATUS_BREAKDOWN.reduce((a, b) => a + b.count, 0);

  return (
    <div
      className="min-h-screen bg-[#FAF3E8] text-[#2A0808] selection:bg-[#E5B84B] selection:text-[#2A0808]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
      {/* =========================================================
          HEADER (Burgundy + Gold)
      ========================================================= */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#230606] via-[#3B0D0C] to-[#561412] text-[#FAF3E8]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-[400px] w-[400px] rounded-full border border-[#E5B84B]/20" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-[320px] w-[320px] rounded-full border border-[#E5B84B]/15" />

        <div className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <button
            onClick={() => onNavigate("/")}
            className="flex items-center gap-3 text-left"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5B84B]/60 bg-[#4A1110] text-[#E5B84B]">
              <Crown className="h-5 w-5" />
            </div>
            <div>
              <span
                className="block text-lg font-bold tracking-wide text-[#FAF3E8]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                RestoFlow
              </span>
              <span className="block text-[10px] uppercase tracking-[0.25em] text-[#E5B84B]">
                Admin Dashboard
              </span>
            </div>
          </button>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full bg-[#E5B84B]/15 px-3 py-1.5 text-xs font-semibold text-[#F5CD67] sm:flex">
              <LayoutDashboard className="h-3.5 w-3.5" />
              {adminName}
            </span>
            <button
              onClick={() => onNavigate("/")}
              className="rounded-full border border-[#E5B84B]/50 px-4 py-2 text-xs font-semibold text-[#FAF3E8] transition hover:bg-[#4A1110]"
            >
              Back to Home
            </button>
          </div>
        </div>

        {/* Page Title */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 pb-10 pt-2 lg:px-10">
          <Reveal>
            <h1
              className="text-3xl font-bold leading-tight text-[#FAF3E8] sm:text-4xl lg:text-5xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Welcome back, <span className="text-[#E5B84B]">{adminName}</span>!
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#E2CEB5]">
              Here's a quick overview of your restaurant's performance today.
            </p>
          </Reveal>
        </div>
      </header>

      {/* =========================================================
          STATS CARDS
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STATS.map((stat, index) => {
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
                        {stat.value.toLocaleString()}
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
      </section>

      {/* =========================================================
          SALES OVERVIEW + ORDER STATUS BREAKDOWN
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 pb-12 lg:px-10">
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
                    Last 7 days performance
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7DD3A8]/15 px-3 py-1.5 text-xs font-semibold text-[#7DD3A8]">
                  <TrendingUp className="h-3.5 w-3.5" />
                  +12.5%
                </span>
              </div>

              {/* Simple CSS Bar Chart */}
              <div className="mt-8 flex h-56 items-end justify-between gap-3">
                {SALES_DATA.map((d) => {
                  const heightPct = (d.value / maxSales) * 100;
                  const isSelected = selectedDay === d.day;
                  return (
                    <button
                      key={d.day}
                      onClick={() => setSelectedDay(d.day)}
                      className="group flex flex-1 flex-col items-center gap-2"
                    >
                      <div className="relative flex w-full flex-1 items-end">
                        <div
                          className={`w-full rounded-t-xl transition-all duration-500 ${
                            isSelected
                              ? "bg-gradient-to-t from-[#561412] to-[#E5B84B]"
                              : "bg-gradient-to-t from-[#E5B84B]/40 to-[#E5B84B]/70 group-hover:from-[#561412] group-hover:to-[#E5B84B]"
                          }`}
                          style={{ height: `${heightPct}%` }}
                        />
                        {isSelected && (
                          <span className="absolute -top-7 left-1/2 -translate-x-1/2 rounded-full bg-[#561412] px-2 py-0.5 text-[10px] font-bold text-[#FAF3E8]">
                            ${d.value.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <span
                        className={`text-xs font-semibold ${
                          isSelected ? "text-[#561412]" : "text-[#6B4E46]"
                        }`}
                      >
                        {d.day}
                      </span>
                    </button>
                  );
                })}
              </div>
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
              <p className="mt-1 text-xs text-[#6B4E46]">Today's breakdown</p>

              {/* Donut placeholder (CSS ring) */}
              <div className="mt-6 flex items-center justify-center">
                <div
                  className="relative flex h-36 w-36 items-center justify-center rounded-full"
                  style={{
                    background: `conic-gradient(
                      #E5B84B 0% ${(STATUS_BREAKDOWN[0].count / totalStatusCount) * 100}%,
                      #F5CD67 ${(STATUS_BREAKDOWN[0].count / totalStatusCount) * 100}% ${((STATUS_BREAKDOWN[0].count + STATUS_BREAKDOWN[1].count) / totalStatusCount) * 100}%,
                      #7DD3A8 ${((STATUS_BREAKDOWN[0].count + STATUS_BREAKDOWN[1].count) / totalStatusCount) * 100}% ${((STATUS_BREAKDOWN[0].count + STATUS_BREAKDOWN[1].count + STATUS_BREAKDOWN[2].count) / totalStatusCount) * 100}%,
                      #B3261E ${((STATUS_BREAKDOWN[0].count + STATUS_BREAKDOWN[1].count + STATUS_BREAKDOWN[2].count) / totalStatusCount) * 100}% 100%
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

              {/* Legend */}
              <div className="mt-6 space-y-3">
                {STATUS_BREAKDOWN.map((s) => (
                  <div
                    key={s.status}
                    className="flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-3 w-3 rounded-full ${s.color}`}
                      />
                      <span className="font-semibold text-[#2A0808]">
                        {s.status}
                      </span>
                    </div>
                    <span className="font-bold text-[#6B4E46]">{s.count}</span>
                  </div>
                ))}
              </div>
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
                onClick={() => onNavigate("/admin/orders")}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#561412] px-4 py-2 text-xs font-bold text-[#FAF3E8] transition hover:bg-[#3B0D0C]"
              >
                View All
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E6D5BC] text-[10px] uppercase tracking-wider text-[#6B4E46]">
                    <th className="px-6 py-3 font-semibold">Order ID</th>
                    <th className="px-6 py-3 font-semibold">Customer</th>
                    <th className="px-6 py-3 font-semibold">Items</th>
                    <th className="px-6 py-3 font-semibold">Total</th>
                    <th className="px-6 py-3 font-semibold">Payment</th>
                    <th className="px-6 py-3 font-semibold">Status</th>
                    <th className="px-6 py-3 font-semibold">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {RECENT_ORDERS.map((order) => (
                    <tr
                      key={order.id}
                      className="border-b border-[#E6D5BC]/60 transition-colors hover:bg-[#FAF3E8]"
                    >
                      <td className="px-6 py-4 font-mono text-xs font-semibold text-[#561412]">
                        {order.id}
                      </td>
                      <td className="px-6 py-4 font-semibold text-[#2A0808]">
                        {order.customer}
                      </td>
                      <td className="px-6 py-4 text-[#6B4E46]">
                        {order.items}
                      </td>
                      <td className="px-6 py-4 font-bold text-[#2A0808]">
                        ${order.total.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-xs text-[#6B4E46]">
                        {order.payment}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={order.status} />
                      </td>
                      <td className="px-6 py-4 text-xs text-[#6B4E46]">
                        {order.time}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </section>

      {/* =========================================================
          TOP DISHES + QUICK ACTIONS
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Top Dishes */}
          <Reveal className="lg:col-span-7" duration={500}>
            <div className="h-full rounded-3xl border border-[#E6D5BC] bg-white p-6 shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <h3
                    className="text-xl font-bold text-[#2A0808]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Top Dishes
                  </h3>
                  <p className="mt-1 text-xs text-[#6B4E46]">
                    Best sellers this week
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E5B84B]/15 text-[#E5B84B]">
                  <Star className="h-5 w-5 fill-[#E5B84B]" />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {TOP_DISHES.map((dish, i) => {
                  const maxOrders = TOP_DISHES[0].orders;
                  const pct = (dish.orders / maxOrders) * 100;
                  return (
                    <div key={dish.name}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-[#2A0808]">
                          {dish.name}
                        </span>
                        <span className="text-xs text-[#6B4E46]">
                          {dish.orders} orders · ${dish.revenue.toFixed(2)}
                        </span>
                      </div>
                      <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#FAF3E8]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#561412] to-[#E5B84B] transition-all duration-700"
                          style={{
                            width: `${pct}%`,
                            transitionDelay: `${i * 100}ms`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Quick Actions */}
          <Reveal className="lg:col-span-5" delay={100} duration={500}>
            <div className="h-full rounded-3xl bg-gradient-to-br from-[#4E1210] to-[#2B0606] p-6 text-[#FAF3E8] shadow-xl">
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

              <div className="mt-6 space-y-3">
                {[
                  { label: "Add New Food", path: "/admin/foods/new", icon: Plus },
                  { label: "Add Category", path: "/admin/categories/new", icon: Flame },
                  { label: "Manage Orders", path: "/admin/orders", icon: ClipboardList },
                  { label: "View Customers", path: "/admin/customers", icon: Users },
                ].map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.label}
                      onClick={() => onNavigate(action.path)}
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
        </div>
      </section>

      {/* =========================================================
          FOOTER
      ========================================================= */}
      <footer className="bg-[#230606] text-[#E2CEB5]">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <div className="flex items-center gap-3">
              <Crown className="h-6 w-6 text-[#E5B84B]" />
              <span
                className="text-lg font-bold text-[#FAF3E8]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                RestoFlow
              </span>
            </div>
            <p className="text-xs text-[#B69B84]">
              © {new Date().getFullYear()} RestoFlow Admin. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}