// src/pages/admin/PaymentManagement.jsx
import React, { useEffect, useMemo, useState } from "react";
import { CreditCard } from "lucide-react";

import Breadcrumb from "../../components/common/Breadcrumb";
import LoadingState from "../../components/common/LoadingState";
import ErrorBanner from "../../components/common/ErrorBanner";
import EmptyState from "../../components/common/EmptyState";
import Reveal from "../../components/common/Reveal";

import PaymentStatsCards from "../../components/admin/payments/PaymentStatsCards";
import PaymentFilters from "../../components/admin/payments/PaymentFilters";
import PaymentTable from "../../components/admin/payments/PaymentTable";

import { getAllPayments, paymentOperation } from "../../Helpers/paymentOperation";

export default function PaymentManagement() {
  const [payments, setPayments] = useState({
    data: [],
    loading: true,
    error: "",
  });

  const [statusFilter, setStatusFilter] = useState("ALL");
  const [methodFilter, setMethodFilter] = useState("ALL");
  const [updatingId, setUpdatingId] = useState(null);
  const [actionError, setActionError] = useState("");

  // =========================================================
  // Fetch
  // =========================================================
  const fetchPayments = async () => {
    setPayments((prev) => ({ ...prev, loading: true, error: "" }));
    try {
      const data = await getAllPayments();
      const list = Array.isArray(data) ? data : data?.results ?? [];
      setPayments({ data: list, loading: false, error: "" });
    } catch (err) {
      setPayments({
        data: [],
        loading: false,
        error: err.message || "Failed to load payments.",
      });
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  // =========================================================
  // Derived
  // =========================================================
  const stats = useMemo(() => {
    const list = payments.data ?? [];
    return {
      total: list.length,
      paid: list.filter((p) => p.status === "PAID").length,
      pending: list.filter((p) => p.status === "PENDING").length,
    };
  }, [payments.data]);

  const filteredPayments = useMemo(() => {
    const list = payments.data ?? [];
    return list.filter((p) => {
      const matchesStatus =
        statusFilter === "ALL" || p.status === statusFilter;
      const matchesMethod =
        methodFilter === "ALL" || p.method === methodFilter;
      return matchesStatus && matchesMethod;
    });
  }, [payments.data, statusFilter, methodFilter]);

  const resetFilters = () => {
    setStatusFilter("ALL");
    setMethodFilter("ALL");
  };

  // =========================================================
  // Handlers
  // =========================================================
  const handleStatusChange = async (payment, newStatus) => {
    if (newStatus === payment.status) return;

    setUpdatingId(payment.id);
    setActionError("");
    try {
      await paymentOperation({
        action: "updateStatus",
        id: payment.id,
        data: { status: newStatus },
      });
      await fetchPayments();
    } catch (err) {
      setActionError(err.message || "Failed to update payment status.");
    } finally {
      setUpdatingId(null);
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
              { label: "Payments" },
            ]}
          />

          <Reveal>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5B84B]/30 bg-[#4A1110]/70 px-3.5 py-1 text-xs font-medium tracking-wider text-[#E5B84B]">
              <CreditCard className="h-3.5 w-3.5" />
              PAYMENTS
            </span>
            <div>
              <h1
                className="text-3xl font-bold leading-tight text-[#FAF3E8] sm:text-4xl lg:text-5xl"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Manage <span className="text-[#E5B84B]">Payments</span>
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#E2CEB5]">
                View all payments and update their status.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="relative h-6 w-full bg-[#FAF3E8]">
          <div className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#FAF3E8] bg-[#561412] text-[#E5B84B]">
            <CreditCard className="h-4 w-4" />
          </div>
        </div>
      </header>

      {/* =========================================================
          CONTENT
      ========================================================= */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        {/* Stats */}
        <PaymentStatsCards stats={stats} />

        {/* Filters */}
        <PaymentFilters
          statusFilter={statusFilter}
          onStatusFilter={setStatusFilter}
          methodFilter={methodFilter}
          onMethodFilter={setMethodFilter}
          onReset={resetFilters}
        />

        {/* Errors */}
        {payments.error && (
          <ErrorBanner message={payments.error} className="mb-5" />
        )}
        {actionError && (
          <ErrorBanner message={actionError} className="mb-5" />
        )}

        {/* Content */}
        {payments.loading ? (
          <LoadingState message="Loading payments..." />
        ) : filteredPayments.length === 0 ? (
          <EmptyState
            icon={CreditCard}
            message={
              (payments.data ?? []).length === 0
                ? "No payments yet."
                : "No payments match your filters."
            }
            actionLabel={
              (payments.data ?? []).length === 0 ? undefined : "Reset Filters"
            }
            onAction={
              (payments.data ?? []).length === 0 ? undefined : resetFilters
            }
          />
        ) : (
          <PaymentTable
            payments={filteredPayments}
            onStatusChange={handleStatusChange}
            updatingId={updatingId}
          />
        )}
      </section>
    </div>
  );
}