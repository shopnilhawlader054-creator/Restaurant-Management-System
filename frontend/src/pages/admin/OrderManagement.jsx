import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Crown,
  ClipboardList,
  Search,
  AlertCircle,
  Loader2,
  CheckCircle2,
  XCircle,
  Clock,
  Loader as LoaderIcon,
  Eye,
  X,
} from "lucide-react";
import { api } from "../../services/api";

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
    const obs = new IntersectionObserver(
      (e) => {
        if (e[0].isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    obs.observe(node);
    return () => obs.disconnect();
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

const STATUS_OPTIONS = ["PENDING", "PREPARING", "COMPLETED", "CANCELLED"];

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
    {status === "PREPARING" && <LoaderIcon className="h-3 w-3 animate-spin" />}
    {status}
  </span>
);

export default function OrderManagement() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [detailOrder, setDetailOrder] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [bill, setBill] = useState(null);

  const [updatingId, setUpdatingId] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api.get("/api/orders/");
      setOrders(res.data?.results || res.data || []);
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const openDetail = async (order) => {
    setDetailOrder(order);
    setBill(null);
    setDetailLoading(true);
    try {
      const res = await api.get(`/api/orders/${order.id}/`);
      setDetailOrder(res.data);
      try {
        const billRes = await api.get(`/api/orders/${order.id}/bill/`);
        setBill(billRes.data);
      } catch (_) {}
    } catch (err) {
      setError(err?.response?.data?.detail || "Failed to load order detail.");
    } finally {
      setDetailLoading(false);
    }
  };

  const updateStatus = async (order, status) => {
    setUpdatingId(order.id);
    try {
      await api.patch(`/api/orders/${order.id}/status/`, { status });
      fetchOrders();
      if (detailOrder?.id === order.id) {
        setDetailOrder({ ...detailOrder, status });
      }
    } catch (err) {
      setError(err?.response?.data?.detail || "Status update failed.");
    } finally {
      setUpdatingId(null);
    }
  };

  const filtered = orders.filter((o) => {
    const matchesSearch =
      o.order_number?.toLowerCase().includes(search.toLowerCase()) ||
      o.customer_username?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "ALL" || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div
      className="min-h-screen bg-[#FAF3E8] text-[#2A0808] selection:bg-[#E5B84B] selection:text-[#2A0808]"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
    >
  

      {/* HERO */}
      <header className="relative overflow-hidden bg-gradient-to-br from-[#230606] via-[#3B0D0C] to-[#561412] text-[#FAF3E8]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-[400px] w-[400px] rounded-full border border-[#E5B84B]/20" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-[320px] w-[320px] rounded-full border border-[#E5B84B]/15" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-10 lg:px-10 lg:py-14">
          <Reveal>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E5B84B]/30 bg-[#4A1110]/70 px-3.5 py-1 text-xs font-medium tracking-wider text-[#E5B84B]">
              <ClipboardList className="h-3.5 w-3.5" />
              ORDER MANAGEMENT
            </span>
            <h1
              className="text-3xl font-bold leading-tight text-[#FAF3E8] sm:text-4xl lg:text-5xl"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Manage <span className="text-[#E5B84B]">Orders</span>
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#E2CEB5]">
              View all customer orders and update their status.
            </p>
          </Reveal>
        </div>

        <div className="relative h-6 w-full bg-[#FAF3E8]">
          <div className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-[#FAF3E8] bg-[#561412] text-[#E5B84B]">
            <ClipboardList className="h-4 w-4" />
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3">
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
        </Reveal>

        {error && (
          <div className="mt-5 flex items-center gap-2 rounded-xl border border-[#8C2420]/35 bg-[#F7E8D0] px-4 py-3 text-sm text-[#6E1916]">
            <AlertCircle className="h-4 w-4 shrink-0" /> {error}
          </div>
        )}

        {loading ? (
          <div className="mt-12 flex items-center justify-center text-[#6B4E46]">
            <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading orders...
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-[#E6D5BC] bg-white/60 p-10 text-center">
            <ClipboardList className="mx-auto h-10 w-10 text-[#E5B84B]" />
            <p className="mt-3 text-sm text-[#6B4E46]">No orders found.</p>
          </div>
        ) : (
          <div className="mt-6 overflow-hidden rounded-3xl border border-[#E6D5BC] bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E6D5BC] text-[10px] uppercase tracking-wider text-[#6B4E46]">
                    <th className="px-6 py-3 font-semibold">Order #</th>
                    <th className="px-6 py-3 font-semibold">Customer</th>
                    <th className="px-6 py-3 font-semibold">Total</th>
                    <th className="px-6 py-3 font-semibold">Status</th>
                    <th className="px-6 py-3 font-semibold">Created</th>
                    <th className="px-6 py-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((o) => (
                    <tr
                      key={o.id}
                      className="border-b border-[#E6D5BC]/60 transition hover:bg-[#FAF3E8]"
                    >
                      <td className="px-6 py-4 font-mono text-xs font-semibold text-[#561412]">
                        {o.order_number}
                      </td>
                      <td className="px-6 py-4 font-semibold text-[#2A0808]">
                        {o.customer_username || o.customer || "—"}
                      </td>
                      <td className="px-6 py-4 font-bold text-[#2A0808]">
                        ${Number(o.total_amount).toFixed(2)}
                      </td>
                      <td className="px-6 py-4">
                        <StatusBadge status={o.status} />
                      </td>
                      <td className="px-6 py-4 text-xs text-[#6B4E46]">
                        {o.created_at
                          ? new Date(o.created_at).toLocaleString()
                          : "—"}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openDetail(o)}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#FAF3E8] px-2.5 py-1.5 text-xs font-semibold text-[#561412] transition hover:bg-[#E5B84B]/20"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            View
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>

      {/* FOOTER */}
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

      {/* DETAIL MODAL */}
      {detailOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E6D5BC] bg-[#FCF5E8] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3
                className="text-xl font-bold text-[#2A0808]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Order #{detailOrder.order_number}
              </h3>
              <button
                onClick={() => setDetailOrder(null)}
                className="rounded-lg p-1.5 text-[#6B4E46] hover:bg-[#FAF3E8]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {detailLoading ? (
              <div className="mt-8 flex items-center justify-center text-[#6B4E46]">
                <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Loading...
              </div>
            ) : (
              <>
                <div className="mt-5">
                  <label className="text-xs font-bold text-[#2B0707]">
                    Update Status
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {STATUS_OPTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => updateStatus(detailOrder, s)}
                        disabled={
                          updatingId === detailOrder.id ||
                          detailOrder.status === s
                        }
                        className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                          detailOrder.status === s
                            ? "bg-[#561412] text-[#FAF3E8]"
                            : "border border-[#DFCBB0] bg-white text-[#6B4E46] hover:border-[#E5B84B] disabled:opacity-50"
                        }`}
                      >
                        {updatingId === detailOrder.id ? (
                          <Loader2 className="inline h-3 w-3 animate-spin" />
                        ) : (
                          s
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#6B4E46]">
                    Items
                  </h4>
                  <div className="mt-2 overflow-hidden rounded-2xl border border-[#E6D5BC] bg-white">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-[#E6D5BC] text-[10px] uppercase tracking-wider text-[#6B4E46]">
                          <th className="px-4 py-2 font-semibold">Food</th>
                          <th className="px-4 py-2 font-semibold">Qty</th>
                          <th className="px-4 py-2 font-semibold">Unit Price</th>
                          <th className="px-4 py-2 font-semibold text-right">Subtotal</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(detailOrder.items || []).map((item, i) => (
                          <tr
                            key={i}
                            className="border-b border-[#E6D5BC]/60 last:border-0"
                          >
                            <td className="px-4 py-3 font-semibold text-[#2A0808]">
                              {item.food_name}
                            </td>
                            <td className="px-4 py-3 text-[#6B4E46]">
                              {item.quantity}
                            </td>
                            <td className="px-4 py-3 text-[#6B4E46]">
                              ${Number(item.unit_price).toFixed(2)}
                            </td>
                            <td className="px-4 py-3 text-right font-bold text-[#2A0808]">
                              ${Number(item.subtotal).toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {bill && (
                  <div className="mt-5 rounded-2xl border border-[#E6D5BC] bg-white p-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#6B4E46]">
                      Bill Summary
                    </h4>
                    <div className="mt-2 space-y-1 text-sm">
                      <div className="flex justify-between text-[#6B4E46]">
                        <span>Subtotal</span>
                        <span>${Number(bill.subtotal).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-[#6B4E46]">
                        <span>Tax</span>
                        <span>${Number(bill.tax || 0).toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between border-t border-[#E6D5BC] pt-2 font-bold text-[#2A0808]">
                        <span>Total</span>
                        <span>
                          $
                          {Number(
                            bill.total || detailOrder.total_amount
                          ).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}