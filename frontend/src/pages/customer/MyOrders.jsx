

import React, { useMemo, useState } from "react";
import {
  Search,
  ShoppingBag,
  Clock,
  CheckCircle2,
  XCircle,
  Package,
  ChefHat,
  Truck,
  Eye,
  ArrowRight,
  CalendarDays,
  Receipt,
  Filter,
  Utensils,
  RotateCcw,
} from "lucide-react";

// Demo Orders
const INITIAL_ORDERS = [
  {
    id: "MGR-2026-00125",
    date: "December 15, 2026",
    time: "01:30 PM",
    status: "PREPARING",
    items: [
      {
        id: 1,
        name: "Chicken Biryani",
        quantity: 2,
        price: 8.99,
        image:
          "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200",
      },
      {
        id: 2,
        name: "Mughlai Chicken",
        quantity: 1,
        price: 9.99,
        image:
          "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200",
      },
    ],
    total: 19.98 + 2 + 8.99,
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Pending",
  },
  {
    id: "MGR-2026-00124",
    date: "December 14, 2026",
    time: "07:45 PM",
    status: "DELIVERED",
    items: [
      {
        id: 3,
        name: "Royal Seekh Kebab",
        quantity: 2,
        price: 8.49,
        image:
          "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200",
      },
      {
        id: 4,
        name: "Chicken Tikka",
        quantity: 1,
        price: 9.99,
        image:
          "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=200",
      },
    ],
    total: 26.97,
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Paid",
  },
  {
    id: "MGR-2026-00123",
    date: "December 12, 2026",
    time: "02:15 PM",
    status: "CONFIRMED",
    items: [
      {
        id: 5,
        name: "Mughlai Chicken",
        quantity: 1,
        price: 9.99,
        image:
          "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=200",
      },
    ],
    total: 11.99,
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Pending",
  },
  {
    id: "MGR-2026-00122",
    date: "December 10, 2026",
    time: "08:00 PM",
    status: "CANCELLED",
    items: [
      {
        id: 6,
        name: "Chicken Biryani",
        quantity: 1,
        price: 8.99,
        image:
          "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=200",
      },
    ],
    total: 10.99,
    paymentMethod: "Cash on Delivery",
    paymentStatus: "Cancelled",
  },
];

const STATUS_CONFIG = {
  PENDING: {
    label: "Pending",
    icon: Clock,
    className: "bg-amber-100 text-amber-700",
  },
  CONFIRMED: {
    label: "Confirmed",
    icon: CheckCircle2,
    className: "bg-blue-100 text-blue-700",
  },
  PREPARING: {
    label: "Preparing",
    icon: ChefHat,
    className: "bg-orange-100 text-orange-700",
  },
  READY: {
    label: "Ready for Delivery",
    icon: Package,
    className: "bg-purple-100 text-purple-700",
  },
  DELIVERED: {
    label: "Delivered",
    icon: Truck,
    className: "bg-emerald-100 text-emerald-700",
  },
  CANCELLED: {
    label: "Cancelled",
    icon: XCircle,
    className: "bg-red-100 text-red-700",
  },
};

const FILTER_OPTIONS = [
  "ALL",
  "PENDING",
  "CONFIRMED",
  "PREPARING",
  "READY",
  "DELIVERED",
  "CANCELLED",
];

export default function MyOrders({
  orders = INITIAL_ORDERS,
  onNavigate = (path) => console.log("Navigate:", path),
  onCancelOrder = (orderId) => console.log("Cancel:", orderId),
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [isCancelling, setIsCancelling] = useState(null);

  const [localOrders, setLocalOrders] = useState(orders);

  // Sync orders when parent receives new API data
  React.useEffect(() => {
    setLocalOrders(orders);
  }, [orders]);

  // Search and Filter
  const filteredOrders = useMemo(() => {
    return localOrders.filter((order) => {
      const matchesSearch = order.id
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesFilter =
        activeFilter === "ALL" || order.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [localOrders, searchTerm, activeFilter]);

  // Statistics
  const stats = useMemo(() => {
    return {
      total: localOrders.length,
      active: localOrders.filter((o) =>
        ["PENDING", "CONFIRMED", "PREPARING", "READY"].includes(o.status)
      ).length,
      delivered: localOrders.filter((o) => o.status === "DELIVERED").length,
      cancelled: localOrders.filter((o) => o.status === "CANCELLED").length,
    };
  }, [localOrders]);

  const handleCancelOrder = async (orderId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmed) return;

    try {
      setIsCancelling(orderId);

      await onCancelOrder(orderId);

      setLocalOrders((prev) =>
        prev.map((order) =>
          order.id === orderId
            ? {
                ...order,
                status: "CANCELLED",
                paymentStatus: "Cancelled",
              }
            : order
        )
      );
    } catch (error) {
      console.error("Order cancellation failed:", error);
      alert("Unable to cancel this order. Please try again.");
    } finally {
      setIsCancelling(null);
    }
  };

  const formatPrice = (price) => `$${Number(price).toFixed(2)}`;

  return (
    <div className="min-h-screen bg-[#FAF3E8] font-['Plus_Jakarta_Sans',sans-serif]">

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#230606]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

          <button onClick={() => onNavigate("/")}>
            <h1 className="font-['Playfair_Display',serif] text-2xl font-bold text-[#E5B84B]">
              The Mughlai Room
            </h1>
            <p className="text-[9px] tracking-[4px] text-[#FAF3E8]/70">
              AUTHENTIC TASTE
            </p>
          </button>

          <button
            onClick={() => onNavigate("/menu")}
            className="flex items-center gap-2 rounded-full bg-[#E5B84B] px-4 py-2.5 text-sm font-bold text-[#230606] transition hover:bg-[#D4A843]"
          >
            <Utensils size={16} />
            <span className="hidden sm:block">Explore Menu</span>
          </button>

        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8">

        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-3 text-sm">
          <button
            onClick={() => onNavigate("/")}
            className="text-[#8C7166] hover:text-[#6E1916]"
          >
            Home
          </button>

          <span className="text-[#C7B49E]">/</span>

          <span className="font-semibold text-[#6E1916]">
            My Orders
          </span>
        </div>

        {/* Heading */}
        <div className="mb-9">
          <span className="text-xs font-bold uppercase tracking-[3px] text-[#B88625]">
            Your Food Journey
          </span>

          <h2 className="mt-3 font-['Playfair_Display',serif] text-4xl font-bold text-[#230606] sm:text-5xl">
            My Orders
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-7 text-[#8C7166]">
            Keep track of your orders, check delivery status, and revisit
            your favorite dishes.
          </p>
        </div>

        {/* Statistics */}
        <section className="mb-9 grid grid-cols-2 gap-4 lg:grid-cols-4">

          {[
            {
              label: "Total Orders",
              value: stats.total,
              icon: ShoppingBag,
              color: "bg-[#F5EAD7] text-[#8B251B]",
            },
            {
              label: "Active Orders",
              value: stats.active,
              icon: Clock,
              color: "bg-blue-50 text-blue-700",
            },
            {
              label: "Delivered",
              value: stats.delivered,
              icon: CheckCircle2,
              color: "bg-emerald-50 text-emerald-700",
            },
            {
              label: "Cancelled",
              value: stats.cancelled,
              icon: XCircle,
              color: "bg-red-50 text-red-600",
            },
          ].map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#E6D5BC] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#9B8276]">
                      {stat.label}
                    </p>

                    <h3 className="mt-3 font-['Playfair_Display',serif] text-3xl font-bold text-[#230606]">
                      {stat.value}
                    </h3>
                  </div>

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.color}`}
                  >
                    <Icon size={22} />
                  </div>
                </div>
              </div>
            );
          })}

        </section>

        {/* Orders Section */}
        <section>

          {/* Search and Filter */}
          <div className="mb-6 rounded-3xl border border-[#E6D5BC] bg-white p-5 shadow-sm">

            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

              <div>
                <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-[#230606]">
                  Order History
                </h3>

                <p className="mt-1 text-xs text-[#9B8276]">
                  {filteredOrders.length} orders found
                </p>
              </div>

              {/* Search */}
              <div className="relative w-full lg:max-w-sm">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B49C8C]"
                />

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by order ID..."
                  className="w-full rounded-xl border border-[#E6D5BC] bg-[#FFFCF7] py-3 pl-11 pr-4 text-sm text-[#230606] outline-none transition placeholder:text-[#A99A8A] focus:border-[#B88625] focus:ring-2 focus:ring-[#E5B84B]/20"
                />
              </div>

            </div>

            {/* Filter Tabs */}
            <div className="mt-6 flex gap-2 overflow-x-auto pb-2">

              {FILTER_OPTIONS.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-bold transition ${
                    activeFilter === filter
                      ? "bg-[#6E1916] text-white shadow-md"
                      : "bg-[#F5EAD7] text-[#806A5F] hover:bg-[#EBDCC3]"
                  }`}
                >
                  {filter === "ALL"
                    ? "All Orders"
                    : filter.replace("_", " ")}
                </button>
              ))}

            </div>
          </div>

          {/* Order Cards */}
          <div className="space-y-5">

            {filteredOrders.length > 0 ? (
              filteredOrders.map((order) => {
                const status =
                  STATUS_CONFIG[order.status] || STATUS_CONFIG.PENDING;

                const StatusIcon = status.icon;

                const canCancel = [
                  "PENDING",
                  "CONFIRMED",
                ].includes(order.status);

                return (
                  <article
                    key={order.id}
                    className="overflow-hidden rounded-3xl border border-[#E6D5BC] bg-white shadow-sm transition hover:shadow-md"
                  >

                    {/* Card Header */}
                    <div className="flex flex-col gap-4 border-b border-[#F0E6D8] bg-[#FFFCF7] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">

                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#B88625]">
                          Order ID
                        </p>

                        <h4 className="mt-2 text-base font-bold text-[#3B0D0C]">
                          #{order.id}
                        </h4>

                        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#9B8276]">
                          <CalendarDays size={14} />
                          {order.date}

                          <span className="text-[#D3C2AF]">•</span>

                          <Clock size={14} />
                          {order.time}
                        </div>
                      </div>

                      {/* Status */}
                      <span
                        className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold ${status.className}`}
                      >
                        <StatusIcon size={15} />
                        {status.label}
                      </span>

                    </div>

                    {/* Card Body */}
                    <div className="p-5 sm:p-7">

                      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

                        {/* Food Items */}
                        <div className="min-w-0 flex-1">

                          <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#9B8276]">
                            Ordered Items
                          </p>

                          <div className="flex flex-wrap gap-3">

                            {order.items.slice(0, 3).map((item) => (
                              <div
                                key={item.id}
                                className="flex min-w-0 items-center gap-3 rounded-2xl bg-[#FAF3E8] p-2.5"
                              >
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="h-14 w-14 rounded-xl object-cover"
                                />

                                <div className="max-w-[130px]">
                                  <p className="truncate text-xs font-bold text-[#3B0D0C]">
                                    {item.name}
                                  </p>

                                  <p className="mt-1 text-[11px] text-[#9B8276]">
                                    Qty: {item.quantity}
                                  </p>
                                </div>
                              </div>
                            ))}

                            {order.items.length > 3 && (
                              <div className="flex h-[74px] items-center justify-center rounded-2xl bg-[#F5EAD7] px-4 text-xs font-bold text-[#6E1916]">
                                +{order.items.length - 3} more
                              </div>
                            )}

                          </div>

                        </div>

                        {/* Price */}
                        <div className="flex items-center justify-between gap-5 border-t border-[#F0E6D8] pt-5 lg:min-w-[180px] lg:flex-col lg:items-end lg:border-0 lg:pt-0">

                          <div>
                            <p className="text-xs text-[#9B8276]">
                              Total Amount
                            </p>

                            <p className="mt-1 font-['Playfair_Display',serif] text-2xl font-bold text-[#6E1916]">
                              {formatPrice(order.total)}
                            </p>
                          </div>

                          <p className="text-[11px] text-[#9B8276]">
                            {order.items.reduce(
                              (sum, item) => sum + item.quantity,
                              0
                            )}{" "}
                            items
                          </p>

                        </div>

                      </div>

                      {/* Footer Actions */}
                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0E6D8] pt-5">

                        <div>
                          <p className="text-[11px] text-[#9B8276]">
                            Payment Method
                          </p>

                          <p className="mt-1 text-xs font-semibold text-[#3B0D0C]">
                            {order.paymentMethod}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-3">

                          {canCancel && (
                            <button
                              onClick={() => handleCancelOrder(order.id)}
                              disabled={isCancelling === order.id}
                              className="rounded-xl border border-red-200 px-4 py-3 text-xs font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                            >
                              {isCancelling === order.id
                                ? "Cancelling..."
                                : "Cancel Order"}
                            </button>
                          )}

                          <button
                            onClick={() =>
                              onNavigate(`/my-orders/${order.id}`)
                            }
                            className="flex items-center gap-2 rounded-xl bg-[#6E1916] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#4E1210]"
                          >
                            <Eye size={16} />
                            View Details
                            <ArrowRight size={15} />
                          </button>

                        </div>

                      </div>

                    </div>
                  </article>
                );
              })
            ) : (

              /* Empty Search / Filter State */
              <div className="rounded-3xl border border-[#E6D5BC] bg-white px-6 py-16 text-center">

                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#F5EAD7] text-[#8B251B]">
                  <ShoppingBag size={35} />
                </div>

                <h3 className="mt-6 font-['Playfair_Display',serif] text-2xl font-bold text-[#230606]">
                  No Orders Found
                </h3>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-[#9B8276]">
                  We couldn't find any orders matching your search.
                  Try another order ID or change the filter.
                </p>

                <button
                  onClick={() => {
                    setSearchTerm("");
                    setActiveFilter("ALL");
                  }}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#6E1916] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#4E1210]"
                >
                  <RotateCcw size={16} />
                  Clear Filters
                </button>

              </div>
            )}

          </div>
        </section>

        {/* Explore Menu */}
        <section className="mt-12 flex flex-col items-center justify-between gap-5 rounded-3xl bg-[#3B0D0C] p-7 sm:flex-row sm:p-9">

          <div>
            <span className="text-xs font-bold uppercase tracking-[2px] text-[#E5B84B]">
              Hungry Again?
            </span>

            <h3 className="mt-3 font-['Playfair_Display',serif] text-2xl font-bold text-white sm:text-3xl">
              Discover Your Next Favorite Dish
            </h3>

            <p className="mt-2 text-sm text-white/60">
              Explore our menu and enjoy another royal experience.
            </p>
          </div>

          <button
            onClick={() => onNavigate("/menu")}
            className="flex shrink-0 items-center gap-3 rounded-full bg-[#E5B84B] px-6 py-3.5 text-sm font-bold text-[#230606] transition hover:bg-[#D4A843]"
          >
            Explore Menu
            <ArrowRight size={17} />
          </button>

        </section>

      </main>

      {/* Footer */}
      <footer className="mt-16 bg-[#230606] px-5 py-10 text-center">
        <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-[#E5B84B]">
          The Mughlai Room
        </h3>

        <p className="mt-2 text-xs tracking-wider text-[#FAF3E8]/60">
          AUTHENTIC TASTE. ROYAL EXPERIENCE.
        </p>

        <p className="mt-6 text-[11px] text-[#FAF3E8]/40">
          © {new Date().getFullYear()} The Mughlai Room. All rights reserved.
        </p>
      </footer>

    </div>
  );
}
