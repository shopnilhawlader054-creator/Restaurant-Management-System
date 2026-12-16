

import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Package,
  ChefHat,
  Truck,
  MapPin,
  Phone,
  User,
  CreditCard,
  ShoppingBag,
  ShieldCheck,
  CalendarDays,
  Receipt,
  XCircle,
  Utensils,
  Copy,
  Check,
} from "lucide-react";

// Demo Order Data
const INITIAL_ORDER = {
  id: "MGR-2026-00125",
  status: "PREPARING",
  orderDate: "December 15, 2026",
  orderTime: "01:30 PM",

  customer: {
    name: "Rahim Ahmed",
    phone: "01712345678",
    email: "rahim@example.com",
  },

  delivery: {
    address: "House 12, Road 5, Dhanmondi",
    city: "Dhaka",
    postalCode: "1205",
  },

  payment: {
    method: "Cash on Delivery",
    status: "Pending",
  },

  items: [
    {
      id: 1,
      name: "Chicken Biryani",
      category: "Biryani",
      price: 8.99,
      quantity: 2,
      image:
        "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300",
    },
    {
      id: 2,
      name: "Mughlai Chicken",
      category: "Curries",
      price: 9.99,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300",
    },
    {
      id: 3,
      name: "Royal Seekh Kebab",
      category: "Kebabs",
      price: 7.49,
      quantity: 1,
      image:
        "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=300",
    },
  ],

  subtotal: 35.46,
  deliveryFee: 2.00,
  discount: 0,
  total: 37.46,

  notes: "Please call before delivery.",
};

// Order Status Configuration
const STATUS_STEPS = [
  {
    key: "PENDING",
    title: "Order Placed",
    description: "Your order has been received.",
    icon: ShoppingBag,
  },
  {
    key: "CONFIRMED",
    title: "Order Confirmed",
    description: "Restaurant confirmed your order.",
    icon: CheckCircle2,
  },
  {
    key: "PREPARING",
    title: "Preparing Food",
    description: "Our chef is preparing your meal.",
    icon: ChefHat,
  },
  {
    key: "READY",
    title: "Ready for Delivery",
    description: "Your food is ready to go.",
    icon: Package,
  },
  {
    key: "DELIVERED",
    title: "Delivered",
    description: "Enjoy your delicious meal!",
    icon: Truck,
  },
];

const STATUS_ORDER = [
  "PENDING",
  "CONFIRMED",
  "PREPARING",
  "READY",
  "DELIVERED",
];

export default function OrderDetails({
  order = INITIAL_ORDER,
  onNavigate = (path) => console.log("Navigate:", path),
  onCancelOrder = (orderId) =>
    console.log("Cancel Order:", orderId),
}) {
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isCancelling, setIsCancelling] = useState(false);
  const [cancelled, setCancelled] = useState(false);

  const currentStatus = cancelled ? "CANCELLED" : order.status;

  const currentStep = STATUS_ORDER.indexOf(currentStatus);

  const isCancelled = currentStatus === "CANCELLED";

  const isDelivered = currentStatus === "DELIVERED";

  const canCancel =
    currentStatus === "PENDING" ||
    currentStatus === "CONFIRMED";

  const subtotal = order.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryFee = order.deliveryFee || 0;
  const discount = order.discount || 0;
  const total = subtotal + deliveryFee - discount;

  const formatPrice = (price) => `$${price.toFixed(2)}`;

  const handleCopyOrderId = async () => {
    try {
      await navigator.clipboard.writeText(order.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("Could not copy order ID:", error);
    }
  };

  const handleCancelOrder = async () => {
    try {
      setIsCancelling(true);

      await onCancelOrder(order.id);

      setCancelled(true);
      setShowCancelModal(false);
    } catch (error) {
      console.error("Order cancellation failed:", error);
      alert("Unable to cancel this order. Please try again.");
    } finally {
      setIsCancelling(false);
    }
  };

  const inputCard =
    "rounded-3xl border border-[#E6D5BC] bg-white p-6 shadow-sm sm:p-7";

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
            onClick={() => onNavigate("/my-orders")}
            className="flex items-center gap-2 rounded-full border border-[#E5B84B]/40 px-4 py-2.5 text-sm font-semibold text-[#E5B84B] transition hover:bg-[#E5B84B] hover:text-[#230606]"
          >
            <Receipt size={17} />
            <span className="hidden sm:block">My Orders</span>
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

          <button
            onClick={() => onNavigate("/my-orders")}
            className="text-[#8C7166] hover:text-[#6E1916]"
          >
            My Orders
          </button>

          <span className="text-[#C7B49E]">/</span>

          <span className="font-semibold text-[#6E1916]">
            Order Details
          </span>
        </div>

        {/* Page Heading */}
        <div className="mb-8">
          <button
            onClick={() => onNavigate("/my-orders")}
            className="mb-5 flex items-center gap-2 text-sm font-semibold text-[#6E1916] transition hover:text-[#B88625]"
          >
            <ArrowLeft size={17} />
            Back to My Orders
          </button>

          <span className="text-xs font-bold uppercase tracking-[3px] text-[#B88625]">
            Order Information
          </span>

          <h2 className="mt-3 font-['Playfair_Display',serif] text-4xl font-bold text-[#230606] sm:text-5xl">
            Order Details
          </h2>

          <p className="mt-3 text-sm text-[#8C7166]">
            Track your order and view all the details.
          </p>
        </div>

        {/* Order Header Card */}
        <section className="mb-8 overflow-hidden rounded-3xl bg-[#3B0D0C] shadow-lg">

          <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">

            <div>
              <p className="text-xs font-semibold uppercase tracking-[2px] text-[#E5B84B]">
                Order Number
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-white sm:text-3xl">
                  #{order.id}
                </h3>

                <button
                  onClick={handleCopyOrderId}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-[#E5B84B] transition hover:bg-white/20"
                  title="Copy Order ID"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-white/60">
                <span className="flex items-center gap-2">
                  <CalendarDays size={15} />
                  {order.orderDate}
                </span>

                <span className="flex items-center gap-2">
                  <Clock size={15} />
                  {order.orderTime}
                </span>
              </div>
            </div>

            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-white/60">
                Order Status
              </p>

              <span
                className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold ${
                  isCancelled
                    ? "bg-red-100 text-red-700"
                    : isDelivered
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-[#E5B84B] text-[#230606]"
                }`}
              >
                {isCancelled ? (
                  <XCircle size={17} />
                ) : isDelivered ? (
                  <CheckCircle2 size={17} />
                ) : (
                  <Clock size={17} />
                )}

                {currentStatus.replace("_", " ")}
              </span>
            </div>

          </div>
        </section>

        {/* Order Tracking */}
        <section className={`${inputCard} mb-8`}>

          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5EAD7] text-[#8B251B]">
              <Truck size={23} />
            </div>

            <div>
              <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-[#230606]">
                Order Tracking
              </h3>

              <p className="mt-1 text-xs text-[#9B8276]">
                Follow your order journey.
              </p>
            </div>
          </div>

          {isCancelled ? (
            <div className="rounded-2xl bg-red-50 p-6 text-center">
              <XCircle size={35} className="mx-auto text-red-500" />

              <h4 className="mt-3 font-bold text-red-700">
                Order Cancelled
              </h4>

              <p className="mt-2 text-sm text-red-600">
                This order has been cancelled.
              </p>
            </div>
          ) : (
            <div className="relative">

              {STATUS_STEPS.map((step, index) => {
                const Icon = step.icon;

                const isCompleted = index <= currentStep;
                const isCurrent = index === currentStep;

                return (
                  <div
                    key={step.key}
                    className="relative flex gap-5 pb-8 last:pb-0"
                  >

                    {/* Timeline Line */}
                    {index !== STATUS_STEPS.length - 1 && (
                      <div
                        className={`absolute left-[21px] top-12 h-full w-[2px] ${
                          index < currentStep
                            ? "bg-[#B88625]"
                            : "bg-[#E6D5BC]"
                        }`}
                      />
                    )}

                    {/* Icon */}
                    <div
                      className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                        isCompleted
                          ? "bg-[#6E1916] text-[#E5B84B]"
                          : "bg-[#F5EAD7] text-[#B49C8C]"
                      }`}
                    >
                      <Icon size={20} />
                    </div>

                    {/* Details */}
                    <div className="flex-1 pt-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h4
                          className={`text-sm font-bold ${
                            isCompleted
                              ? "text-[#3B0D0C]"
                              : "text-[#A99A8A]"
                          }`}
                        >
                          {step.title}
                        </h4>

                        {isCurrent && (
                          <span className="rounded-full bg-[#F5EAD7] px-3 py-1 text-[10px] font-bold text-[#8B251B]">
                            CURRENT
                          </span>
                        )}

                        {isCompleted && !isCurrent && (
                          <CheckCircle2
                            size={15}
                            className="text-emerald-600"
                          />
                        )}
                      </div>

                      <p className="mt-2 text-xs text-[#9B8276]">
                        {step.description}
                      </p>
                    </div>

                  </div>
                );
              })}

            </div>
          )}

        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3">

          {/* Left Column */}
          <div className="space-y-8 lg:col-span-2">

            {/* Ordered Items */}
            <section className={inputCard}>

              <div className="mb-7 flex items-center justify-between">
                <div>
                  <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-[#230606]">
                    Ordered Items
                  </h3>

                  <p className="mt-1 text-xs text-[#9B8276]">
                    {order.items.length} different dishes
                  </p>
                </div>

                <Utensils className="text-[#B88625]" size={24} />
              </div>

              <div className="space-y-5">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center gap-4 border-b border-[#F0E6D8] pb-5 last:border-0 last:pb-0"
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 rounded-2xl object-cover"
                    />

                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#B88625]">
                        {item.category}
                      </span>

                      <h4 className="mt-1 font-['Playfair_Display',serif] text-lg font-bold text-[#3B0D0C]">
                        {item.name}
                      </h4>

                      <p className="mt-2 text-xs text-[#9B8276]">
                        ${item.price.toFixed(2)} × {item.quantity}
                      </p>
                    </div>

                    <p className="text-base font-bold text-[#6E1916]">
                      {formatPrice(item.price * item.quantity)}
                    </p>

                  </div>
                ))}
              </div>

            </section>

            {/* Delivery Information */}
            <section className={inputCard}>

              <div className="mb-7 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5EAD7] text-[#8B251B]">
                  <MapPin size={23} />
                </div>

                <div>
                  <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-[#230606]">
                    Delivery Information
                  </h3>

                  <p className="mt-1 text-xs text-[#9B8276]">
                    Your delivery details.
                  </p>
                </div>
              </div>

              <div className="space-y-5">

                <div className="flex items-start gap-4">
                  <User size={18} className="mt-1 text-[#B88625]" />

                  <div>
                    <p className="text-xs text-[#9B8276]">Customer Name</p>

                    <p className="mt-1 text-sm font-bold text-[#3B0D0C]">
                      {order.customer.name}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone size={18} className="mt-1 text-[#B88625]" />

                  <div>
                    <p className="text-xs text-[#9B8276]">Phone Number</p>

                    <p className="mt-1 text-sm font-bold text-[#3B0D0C]">
                      {order.customer.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <MapPin size={18} className="mt-1 text-[#B88625]" />

                  <div>
                    <p className="text-xs text-[#9B8276]">Delivery Address</p>

                    <p className="mt-1 text-sm font-bold leading-6 text-[#3B0D0C]">
                      {order.delivery.address}
                      <br />
                      {order.delivery.city},{" "}
                      {order.delivery.postalCode}
                    </p>
                  </div>
                </div>

              </div>

              {order.notes && (
                <div className="mt-6 rounded-2xl bg-[#F5EAD7] p-4">
                  <p className="text-xs font-bold text-[#6E1916]">
                    Delivery Instructions
                  </p>

                  <p className="mt-2 text-sm leading-6 text-[#806A5F]">
                    {order.notes}
                  </p>
                </div>
              )}

            </section>

            {/* Payment Information */}
            <section className={inputCard}>

              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5EAD7] text-[#8B251B]">
                  <CreditCard size={23} />
                </div>

                <div>
                  <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-[#230606]">
                    Payment Information
                  </h3>

                  <p className="mt-1 text-xs text-[#9B8276]">
                    Payment details for this order.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#FAF3E8] p-5">

                <div>
                  <p className="text-xs text-[#9B8276]">
                    Payment Method
                  </p>

                  <p className="mt-2 text-sm font-bold text-[#3B0D0C]">
                    {order.payment.method}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[#9B8276]">
                    Payment Status
                  </p>

                  <span
                    className={`mt-2 inline-flex rounded-full px-4 py-2 text-xs font-bold ${
                      order.payment.status === "Paid"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {isCancelled ? "Cancelled" : order.payment.status}
                  </span>
                </div>

              </div>

            </section>

          </div>

          {/* Right Column */}
          <aside className="space-y-6 lg:sticky lg:top-28">

            {/* Price Summary */}
            <section className="overflow-hidden rounded-3xl border border-[#E6D5BC] bg-white shadow-sm">

              <div className="bg-[#3B0D0C] p-6">
                <div className="flex items-center gap-3">
                  <Receipt className="text-[#E5B84B]" size={22} />

                  <h3 className="font-['Playfair_Display',serif] text-2xl font-bold text-white">
                    Order Summary
                  </h3>
                </div>
              </div>

              <div className="p-6">

                <div className="space-y-5">

                  <div className="flex justify-between text-sm">
                    <span className="text-[#8C7166]">Subtotal</span>

                    <span className="font-semibold text-[#3B0D0C]">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-[#8C7166]">Delivery Fee</span>

                    <span className="font-semibold text-[#3B0D0C]">
                      {formatPrice(deliveryFee)}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-[#8C7166]">Discount</span>

                    <span className="font-semibold text-emerald-600">
                      -{formatPrice(discount)}
                    </span>
                  </div>

                </div>

                <div className="my-6 border-t border-[#E6D5BC]" />

                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#230606]">
                    Total Amount
                  </span>

                  <span className="font-['Playfair_Display',serif] text-3xl font-bold text-[#6E1916]">
                    {formatPrice(total)}
                  </span>
                </div>

                <div className="mt-6 flex items-start gap-3 rounded-2xl bg-[#F5EAD7] p-4">
                  <ShieldCheck
                    size={20}
                    className="mt-1 shrink-0 text-[#B88625]"
                  />

                  <p className="text-xs leading-6 text-[#806A5F]">
                    Your order information is securely stored.
                  </p>
                </div>

              </div>
            </section>

            {/* Cancel Order */}
            {canCancel && !isCancelled && (
              <button
                onClick={() => setShowCancelModal(true)}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-200 bg-white px-5 py-4 text-sm font-bold text-red-600 transition hover:bg-red-50"
              >
                <XCircle size={18} />
                Cancel Order
              </button>
            )}

            {/* Order Again */}
            {isDelivered && (
              <button
                onClick={() => onNavigate("/menu")}
                className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#6E1916] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#4E1210]"
              >
                <ShoppingBag size={18} />
                Order Again
                <ArrowRight size={18} />
              </button>
            )}

            {/* Help Card */}
            <div className="rounded-3xl border border-[#E6D5BC] bg-[#F5EAD7] p-6">

              <h4 className="font-['Playfair_Display',serif] text-xl font-bold text-[#3B0D0C]">
                Need Help?
              </h4>

              <p className="mt-2 text-xs leading-6 text-[#8C7166]">
                Have questions about your order? Contact our restaurant
                support team.
              </p>

              <button
                onClick={() => onNavigate("/contact")}
                className="mt-5 flex items-center gap-2 text-sm font-bold text-[#6E1916] transition hover:text-[#B88625]"
              >
                Contact Support
                <ArrowRight size={16} />
              </button>

            </div>

          </aside>
        </div>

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

      {/* Cancel Confirmation Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#230606]/70 p-5 backdrop-blur-sm">

          <div className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-500">
              <XCircle size={32} />
            </div>

            <h3 className="mt-5 text-center font-['Playfair_Display',serif] text-2xl font-bold text-[#230606]">
              Cancel This Order?
            </h3>

            <p className="mt-3 text-center text-sm leading-7 text-[#8C7166]">
              Are you sure you want to cancel this order? This action
              cannot be undone.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3">

              <button
                onClick={() => setShowCancelModal(false)}
                disabled={isCancelling}
                className="rounded-xl border border-[#E6D5BC] px-4 py-3 text-sm font-bold text-[#6E1916] transition hover:bg-[#FAF3E8]"
              >
                Keep Order
              </button>

              <button
                onClick={handleCancelOrder}
                disabled={isCancelling}
                className="rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-red-700 disabled:opacity-50"
              >
                {isCancelling ? "Cancelling..." : "Yes, Cancel"}
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
