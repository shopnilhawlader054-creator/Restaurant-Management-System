// src/pages/customer/MyOrders.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingBag, Utensils } from "lucide-react";

import LoadingState from "../../components/common/LoadingState";
import ErrorBanner from "../../components/common/ErrorBanner";
import EmptyState from "../../components/common/EmptyState";

import OrderStatsCards from "../../components/orders/OrderStatsCards";
import OrdersFilterBar from "../../components/orders/OrdersFilterBar";
import OrderCard from "../../components/orders/OrderCard";

import { useAuth } from "../../context/AuthContext";
import { orderOperation } from "../../Helpers/orderOperation";
import { useCheckout } from "../../context/CheckoutContext";

export default function MyOrders() {
  const navigate = useNavigate();
  const { auth } = useAuth();
  const { orders, fetchOrders } = useCheckout();

  const [actionError, setActionError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [isCancelling, setIsCancelling] = useState(null);

  // গেস্ট চেক
  useEffect(() => {
    if (!auth?.access) {
      navigate("/login");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth?.access]);

  const filteredOrders = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return orders.data.filter((order) => {
      const matchesSearch =
        !term ||
        String(order.order_number ?? order.id)
          .toLowerCase()
          .includes(term);
      const matchesFilter =
        activeFilter === "ALL" || order.status === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [orders.data, searchTerm, activeFilter]);

  const stats = useMemo(
    () => ({
      total: orders.data.length,
      active: orders.data.filter((o) =>
        ["PENDING", "CONFIRMED", "PREPARING", "READY"].includes(o.status)
      ).length,
      delivered: orders.data.filter((o) => o.status === "DELIVERED").length,
      cancelled: orders.data.filter((o) => o.status === "CANCELLED").length,
    }),
    [orders.data]
  );

  const handleCancelOrder = async (order) => {
    const ok = window.confirm(
      `Cancel order #${order.order_number ?? order.id}? This cannot be undone.`
    );
    if (!ok) return;

    setIsCancelling(order.id);
    setActionError("");
    try {
      await orderOperation({ action: "cancel", id: order.id });
      await fetchOrders();
    } catch (err) {
      setActionError(err.message || "Failed to cancel order.");
    } finally {
      setIsCancelling(null);
    }
  };

  const resetFilters = () => {
    setSearchTerm("");
    setActiveFilter("ALL");
  };

  if (orders.loading) {
    return (
      <div className="min-h-screen bg-[#FAF3E8]">
        <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
          <LoadingState message="Loading orders..." />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF3E8]">
      <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-3 text-sm">
          <button
            onClick={() => navigate("/")}
            className="text-[#8C7166] hover:text-[#6E1916]"
          >
            Home
          </button>
          <span className="text-[#C7B49E]">/</span>
          <span className="font-semibold text-[#6E1916]">My Orders</span>
        </div>

        {/* Heading */}
        <div className="mb-9">
          <span className="text-xs font-bold uppercase tracking-[3px] text-[#B88625]">
            Your Food Journey
          </span>
          <h1
            className="mt-3 text-4xl font-bold text-[#230606] sm:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            My Orders
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-7 text-[#8C7166]">
            Keep track of your orders, check delivery status, and revisit your
            favorite dishes.
          </p>
        </div>

        {orders.error && (
          <ErrorBanner message={orders.error} className="mb-5" />
        )}
        {actionError && <ErrorBanner message={actionError} className="mb-5" />}

        {orders.data.length === 0 ? (
          <EmptyState
            icon={ShoppingBag}
            message="You haven't placed any orders yet."
            actionLabel="Explore Menu"
            onAction={() => navigate("/menu")}
          />
        ) : (
          <>
            <OrderStatsCards stats={stats} />

            <OrdersFilterBar
              searchTerm={searchTerm}
              onSearch={setSearchTerm}
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              filteredCount={filteredOrders.length}
            />

            {filteredOrders.length === 0 ? (
              <EmptyState
                icon={Utensils}
                message="No orders match your search or filter."
                actionLabel="Clear Filters"
                onAction={resetFilters}
              />
            ) : (
              <div className="space-y-5">
                {filteredOrders.map((order) => (
                  <OrderCard
                    key={order.id}
                    order={order}
                    onCancel={handleCancelOrder}
                    onView={(o) => navigate(`/orders/${o.id}`)}
                    isCancelling={isCancelling === order.id}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}