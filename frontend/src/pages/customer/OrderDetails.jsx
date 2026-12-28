// src/pages/customer/OrderDetails.jsx
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Wallet } from "lucide-react";

import LoadingState from "../../components/common/LoadingState";
import ErrorBanner from "../../components/common/ErrorBanner";
import EmptyState from "../../components/common/EmptyState";

import OrderStatusTimeline from "../../components/orders/OrderStatusTimeline";
import OrderDetailsItems from "../../components/orders/OrderDetailsItems";
import { STATUS_CONFIG } from "../../components/orders/OrderCard";

import { useAuth } from "../../context/AuthContext";
import { useCheckout } from "../../context/CheckoutContext";
import { orderOperation } from "../../Helpers/orderOperation";

const PAYMENT_LABELS = {
  CASH: "Cash",
  CARD: "Card",
  MOBILE_BANKING: "Mobile Banking",
};

const PAYMENT_STATUS_LABELS = {
  PENDING: "Pending",
  COMPLETED: "Completed",
  FAILED: "Failed",
};

export default function OrderDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { auth } = useAuth();
  const { orders, fetchOrders } = useCheckout();

  const [actionError, setActionError] = useState("");
  const [isCancelling, setIsCancelling] = useState(false);

  const order = orders.data?.find(
    (o) => String(o.id) === String(id)
  );

  React.useEffect(() => {
    if (!auth?.access) {
      navigate("/login");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth?.access]);

  const handleCancelOrder = async () => {
    const ok = window.confirm(
      `Cancel order #${order.order_number ?? order.id}? This cannot be undone.`
    );
    if (!ok) return;

    setIsCancelling(true);
    setActionError("");
    try {
      await orderOperation({ action: "cancel", id: order.id });
      await fetchOrders();
    } catch (err) {
      setActionError(err.message || "Failed to cancel order.");
    } finally {
      setIsCancelling(false);
    }
  };

  if (orders.loading) {
    return (
      <div className="min-h-screen bg-[#FAF3E8]">
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          <LoadingState message="Loading order details..." />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF3E8]">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        {/* Back */}
        <button
          type="button"
          onClick={() => navigate("/my-orders")}
          className="mb-5 inline-flex items-center gap-2 text-xs font-semibold text-[#6E1916] transition hover:text-[#B88625] sm:mb-6 sm:text-sm"
        >
          <ArrowLeft size={16} />
          Back to My Orders
        </button>

        {orders.error && (
          <ErrorBanner message={orders.error} className="mb-4 sm:mb-5" />
        )}
        {actionError && (
          <ErrorBanner message={actionError} className="mb-4 sm:mb-5" />
        )}

        {!order ? (
          <EmptyState
            icon={Wallet}
            message="Order not found."
            actionLabel="Back to My Orders"
            onAction={() => navigate("/my-orders")}
          />
        ) : (
          <>
            {/* Header */}
            <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-[2.5px] text-[#B88625] sm:text-xs sm:tracking-[3px]">
                  Order Details
                </p>
                <h1
                  className="mt-1.5 break-words text-2xl font-bold text-[#230606] sm:mt-2 sm:text-3xl lg:text-4xl"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  #{order.order_number ?? order.id}
                </h1>
                <p className="mt-1.5 text-xs text-[#8C7166] sm:mt-2 sm:text-sm">
                  {order.created_at
                    ? new Date(order.created_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : ""}
                  {" • "}
                  {order.created_at
                    ? new Date(order.created_at).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : ""}
                </p>
              </div>

              <div className="shrink-0">
                {(() => {
                  const s = STATUS_CONFIG[order.status] || STATUS_CONFIG.PENDING;
                  const Icon = s.icon;
                  return (
                    <span
                      className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-bold sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs ${s.className}`}
                    >
                      <Icon size={14} />
                      {s.label}
                    </span>
                  );
                })()}
              </div>
            </div>

            {/* Main content — PC-তে 2 কলাম, মোবাইলে 1 কলাম */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
              {/* Left Column */}
              <div className="space-y-5 lg:col-span-7 lg:space-y-6">
                <OrderStatusTimeline status={order.status} />

                <OrderDetailsItems items={order.items ?? []} />
              </div>

              {/* Right Column */}
              <div className="space-y-5 lg:col-span-5 lg:space-y-6">
                {/* Total */}
                <div className="rounded-3xl bg-[#4E1210] p-5 text-[#FAF3E8] shadow-xl sm:p-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold sm:text-base">
                      Total Amount
                    </span>
                    <span
                      className="text-2xl font-extrabold text-[#E5B84B] sm:text-3xl"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      ${Number(order.total_amount ?? order.total ?? 0).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Payment */}
                <div className="rounded-3xl border border-[#E6D5BC] bg-white p-5 shadow-sm sm:p-6">
                  <p className="mb-4 text-[11px] font-bold uppercase tracking-wider text-[#B88625] sm:text-xs">
                    Payment Information
                  </p>
                  <div className="space-y-3 text-sm text-[#3B0D0C]">
                    <div className="flex items-start gap-3">
                      <Wallet
                        size={16}
                        className="mt-0.5 shrink-0 text-[#B88625]"
                      />
                      <span className="break-words">
                        {PAYMENT_LABELS[order.payment?.method] ??
                          order.payment?.method ??
                          "—"}
                      </span>
                    </div>
                    <div className="text-xs text-[#9B8276]">
                      Status:{" "}
                      {PAYMENT_STATUS_LABELS[order.payment?.status] ??
                        order.payment?.status ??
                        "—"}
                    </div>
                  </div>
                </div>

                {/* Cancel */}
                {order.status === "PENDING" && (
                  <button
                    onClick={handleCancelOrder}
                    disabled={isCancelling}
                    className="w-full rounded-xl border border-red-200 px-5 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-50 sm:py-3.5"
                  >
                    {isCancelling ? "Cancelling..." : "Cancel Order"}
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}