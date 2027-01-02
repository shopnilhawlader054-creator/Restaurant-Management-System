// src/pages/admin/OrderManagement.jsx
import React, { useEffect, useMemo, useState } from "react";
import { ClipboardList } from "lucide-react";

import Breadcrumb from "../../components/common/Breadcrumb";
import LoadingState from "../../components/common/LoadingState";
import ErrorBanner from "../../components/common/ErrorBanner";
import EmptyState from "../../components/common/EmptyState";
import Reveal from "../../components/common/Reveal";

import OrderStatsCards from "../../components/admin/orders/OrderStatsCards";
import OrderFilters from "../../components/admin/orders/OrderFilters";
import OrderTable from "../../components/admin/orders/OrderTable";
import OrderDetailsModal from "../../components/admin/orders/OrderDetailsModal";

import { useCheckout } from "../../context/CheckoutContext";
import { orderOperation } from "../../Helpers/orderOperation";

export default function OrderManagement() {
  const { orders, fetchOrders } = useCheckout();

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [dateFilter, setDateFilter] = useState("");

  const [detailsOrder, setDetailsOrder] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);
  const [billLoadingId, setBillLoadingId] = useState(null);
  const [actionError, setActionError] = useState("");

  // প্রথমবার অর্ডার লোড
  useEffect(() => {
    if (orders.data.length === 0) {
      fetchOrders();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // =========================================================
  // Stats
  // =========================================================
  const stats = useMemo(() => {
    const list = orders.data ?? [];
    return {
      total: list.length,
      pending: list.filter((o) => o.status === "PENDING").length,
      completed: list.filter((o) => o.status === "COMPLETED").length,
      cancelled: list.filter((o) => o.status === "CANCELLED").length,
    };
  }, [orders.data]);

  // =========================================================
  // Filters (client-side)
  // =========================================================
  const filteredOrders = useMemo(() => {
    const list = orders.data ?? [];
    const q = searchTerm.trim().toLowerCase();

    return list.filter((order) => {
      const matchesSearch =
        !q ||
        String(order.order_number ?? order.id)
          .toLowerCase()
          .includes(q);

      const matchesStatus =
        statusFilter === "ALL" || order.status === statusFilter;

      const matchesDate =
        !dateFilter ||
        new Date(order.created_at).toISOString().slice(0, 10) === dateFilter;

      return matchesSearch && matchesStatus && matchesDate;
    });
  }, [orders.data, searchTerm, statusFilter, dateFilter]);

  const resetFilters = () => {
    setSearchTerm("");
    setStatusFilter("ALL");
    setDateFilter("");
  };

  // =========================================================
  // Handlers
  // =========================================================
  const handleStatusChange = async (order, newStatus) => {
    if (newStatus === order.status) return;

    setUpdatingId(order.id);
    setActionError("");
    try {
      await orderOperation({
        action: "update",
        id: order.id,
        data: { status: newStatus },
      });
      await fetchOrders();

      // Details modal-এ থাকলে সেটিও রিফ্রেশ
      if (detailsOrder?.id === order.id) {
        const updated = (orders.data ?? []).find((o) => o.id === order.id);
        // fetchOrders()-এর পর data আপডেট হবে, তবে লোকাল স্টেটও আপডেট করা দরকার
        setDetailsOrder((prev) =>
          prev && prev.id === order.id ? { ...prev, status: newStatus } : prev
        );
      }
    } catch (err) {
      setActionError(err.message || "Failed to update status.");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleBill = async (order) => {
    setBillLoadingId(order.id);
    setActionError("");
    try {
      const res = await orderOperation({
        action: "billPdf",
        id: order.id,
      });

      // Blob ডাউনলোড
      const blob = res?.data ?? res;
      const url = URL.createObjectURL(new Blob([blob], { type: "application/pdf" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = `order-${order.order_number ?? order.id}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      setActionError(err.message || "Failed to download bill.");
    } finally {
      setBillLoadingId(null);
    }
  };

  // =========================================================
  // Render
  // =========================================================
  return (
    <div className="relative">
      {/* =========================================================
          HERO
      ========================================================= */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#230606] via-[#3B0D0C] to-[#561412] text-[#FAF3E8]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-[400px] w-[400px] rounded-full border border-[#E5B84B]/20" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-[320px] w-[320px] rounded-full border border-[#E5B84B]/15" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-14">
          <Breadcrumb
            variant="dark"
            className="mb-4"
            items={[
              { label: "Admin", to: "/admin" },
              { label: "Orders" },
            ]}
          />

          <Reveal>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5B84B]/30 bg-[#4A1110]/70 px-3.5 py-1 text-xs font-medium tracking-wider text-[#E5B84B]">
              <ClipboardList className="h-3.5 w-3.5" />
              ORDERS
            </span>
            <div>
              <h1
                className="text-3xl font-bold leading-tight text-[#FAF3E8] sm:text-4xl lg:text-5xl"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Manage <span className="text-[#E5B84B]">Orders</span>
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#E2CEB5]">
                View all orders, update their status, and download bills.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="relative h-6 w-full bg-[#FAF3E8]">
          <div className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#FAF3E8] bg-[#561412] text-[#E5B84B]">
            <ClipboardList className="h-4 w-4" />
          </div>
        </div>
      </header>

      {/* =========================================================
          CONTENT
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        {/* Stats */}
        <OrderStatsCards stats={stats} />

        {/* Filters */}
        <OrderFilters
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          statusFilter={statusFilter}
          onStatusFilter={setStatusFilter}
          dateFilter={dateFilter}
          onDateFilter={setDateFilter}
          onReset={resetFilters}
        />

        {/* Errors */}
        {orders.error && <ErrorBanner message={orders.error} className="mb-5" />}
        {actionError && <ErrorBanner message={actionError} className="mb-5" />}

        {/* Content */}
        {orders.loading ? (
          <LoadingState message="Loading orders..." />
        ) : filteredOrders.length === 0 ? (
          <EmptyState
            icon={ClipboardList}
            message={
              (orders.data ?? []).length === 0
                ? "No orders yet."
                : "No orders match your filters."
            }
            actionLabel={
              (orders.data ?? []).length === 0 ? undefined : "Reset Filters"
            }
            onAction={
              (orders.data ?? []).length === 0 ? undefined : resetFilters
            }
          />
        ) : (
          <OrderTable
            orders={filteredOrders}
            onView={setDetailsOrder}
            onStatusChange={handleStatusChange}
            onBill={handleBill}
            updatingId={updatingId}
            billLoadingId={billLoadingId}
          />
        )}
      </section>

      {/* Order Details Modal */}
      <OrderDetailsModal
        open={Boolean(detailsOrder)}
        order={detailsOrder}
        onClose={() => setDetailsOrder(null)}
        onStatusChange={handleStatusChange}
        onBill={handleBill}
        updating={updatingId === detailsOrder?.id}
        billLoading={billLoadingId === detailsOrder?.id}
      />
    </div>
  );
}