import React, { useEffect, useState } from "react";
import { CreditCard, Search, AlertCircle, Loader2, CheckCircle2, Clock } from "lucide-react";
import { api } from "../../services/api";

const STATUS_OPTIONS = ["PENDING", "PAID"];

const statusStyles = {
  PENDING: "bg-[#E5B84B]/15 text-[#E5B84B] border-[#E5B84B]/40",
  PAID: "bg-[#7DD3A8]/15 text-[#7DD3A8] border-[#7DD3A8]/40",
};

export default function PaymentManagement() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchPayments = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/api/payments/");
      setPayments(res.data?.results || res.data || []);
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to load payments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const updateStatus = async (payment, status) => {
    setUpdatingId(payment.id);
    try {
      await api.patch(`/api/payments/${payment.id}/`, { status });
      fetchPayments();
    } catch (err) {
      setError(err?.response?.data?.detail || "Status update failed.");
    } finally {
      setUpdatingId(null);
    }
  };

  const filtered = payments.filter((p) => {
    const orderNo = p.order_number || p.order?.order_number || "";
    const customer = p.customer_username || p.order?.customer_username || "";
    const matchesSearch =
      orderNo.toLowerCase().includes(search.toLowerCase()) ||
      customer.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
      <div>
        <h1
          className="text-3xl font-bold text-[#2A0808]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Payments
        </h1>
        <p className="mt-1 text-sm text-[#6B4E46]">
          View payments and mark them as paid.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F5E56]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by order # or customer..."
            className="w-full rounded-xl border border-[#DFCBB0] bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#561412] focus:ring-2 focus:ring-[#E5B84B]/30"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["ALL", ...STATUS_OPTIONS].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                statusFilter === s
                  ? "bg-[#561412] text-[#FAF3E8]"
                  : "border border-[#DFCBB0] bg-white text-[#6B4E46] hover:border-[#E5B84B]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#8C2420]/35 bg-[#F7E8D0] px-4 py-3 text-sm text-[#6E1916]">
          <AlertCircle className="h-4 w-4 shrink-0" /> {error}
        </div>
      )}

      {loading ? (
        <div className="mt-12 flex items-center justify-center text-[#6B4E46]">
          <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading payments...
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-dashed border-[#E6D5BC] bg-white/60 p-10 text-center">
          <CreditCard className="mx-auto h-10 w-10 text-[#E5B84B]" />
          <p className="mt-3 text-sm text-[#6B4E46]">No payments found.</p>
        </div>
      ) : (
        <div className="mt-6 overflow-hidden rounded-3xl border border-[#E6D5BC] bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-[#E6D5BC] text-[10px] uppercase tracking-wider text-[#6B4E46]">
                  <th className="px-6 py-3 font-semibold">Order #</th>
                  <th className="px-6 py-3 font-semibold">Method</th>
                  <th className="px-6 py-3 font-semibold">Amount</th>
                  <th className="px-6 py-3 font-semibold">Status</th>
                  <th className="px-6 py-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr
                    key={p.id}
                    className="border-b border-[#E6D5BC]/60 transition hover:bg-[#FAF3E8]"
                  >
                    <td className="px-6 py-4 font-mono text-xs font-semibold text-[#561412]">
                      {p.order_number || p.order?.order_number || `#${p.order}`}
                    </td>
                    <td className="px-6 py-4 text-xs font-semibold uppercase text-[#6B4E46]">
                      {p.method}
                    </td>
                    <td className="px-6 py-4 font-bold text-[#2A0808]">
                      ${Number(p.amount).toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase ${
                          statusStyles[p.status] ||
                          "bg-white/10 text-[#FAF3E8] border-white/20"
                        }`}
                      >
                        {p.status === "PAID" && <CheckCircle2 className="h-3 w-3" />}
                        {p.status === "PENDING" && <Clock className="h-3 w-3" />}
                        {p.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      {p.status === "PENDING" ? (
                        <button
                          onClick={() => updateStatus(p, "PAID")}
                          disabled={updatingId === p.id}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#7DD3A8] px-3.5 py-1.5 text-xs font-bold text-[#1F4A35] transition hover:bg-[#6BC498] disabled:opacity-50"
                        >
                          {updatingId === p.id ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          ) : (
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          )}
                          Mark Paid
                        </button>
                      ) : (
                        <span className="text-[10px] font-semibold uppercase text-[#6B4E46]">
                          Done
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
