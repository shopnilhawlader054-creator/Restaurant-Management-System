// src/pages/customer/Checkout.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Truck, CreditCard, Wallet, Loader2 } from "lucide-react";

import Modal from "../../components/common/Modal";
import { orderService } from "../../services/orderService";
import { useCart } from "../../context/CartContext";

const PAYMENT_METHODS = [
  {
    value: "CASH",
    label: "Cash",
    description: "Pay when your food arrives.",
    icon: Truck,
  },
  {
    value: "CARD",
    label: "Card",
    description: "Pay with credit or debit card.",
    icon: CreditCard,
  },
  {
    value: "MOBILE_BANKING",
    label: "Mobile Banking",
    description: "bKash / Nagad",
    icon: Wallet,
  },
];

export default function Checkout() {
  const navigate = useNavigate();

  const [selectedMethod, setSelectedMethod] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("Order Failed");
  const [modalMessage, setModalMessage] = useState("");
  const [unavailableItems, setUnavailableItems] = useState([]);

    const {fetchCart} = useCart();

  const handlePaymentClick = async (method) => {
    if (isSubmitting) return;

    setSelectedMethod(method);
    setIsSubmitting(true);

    try {
      await orderService.create({ payment_method: method });
      fetchCart(); // Clear the cart after successful order

      // সফল → হোমে
      navigate("/");
    } catch (err) {
      // Backend error handle
      setModalTitle("Order Failed");
      setModalMessage(err?.detail || "Something went wrong. Please try again.");

      if (Array.isArray(err?.has_unavailable_items) && err.has_unavailable_items.length > 0) {
        setUnavailableItems(err.has_unavailable_items);
      } else {
        setUnavailableItems([]);
      }

      setModalOpen(true);
    } finally {
      setIsSubmitting(false);
      setSelectedMethod(null);
    }
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalMessage("");
    setUnavailableItems([]);
  };

  return (
    <div className="min-h-screen bg-[#FAF3E8]">
      <main className="mx-auto max-w-3xl px-5 py-12 lg:px-8 lg:py-16">
        {/* Heading */}
        <div className="mb-10 text-center">
          <span className="mb-3 inline-block text-xs font-bold uppercase tracking-[3px] text-[#B88625]">
            Almost There
          </span>
          <h1
            className="text-4xl font-bold text-[#230606] sm:text-5xl"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Choose Payment Method
          </h1>
          <p className="mt-3 text-sm text-[#8C7166]">
            Select how you'd like to pay to confirm your order.
          </p>
        </div>

        {/* Payment Method Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {PAYMENT_METHODS.map((method) => {
            const Icon = method.icon;
            const isActive = selectedMethod === method.value;
            const disabled = isSubmitting;

            return (
              <button
                key={method.value}
                type="button"
                onClick={() => handlePaymentClick(method.value)}
                disabled={disabled}
                className={`group flex flex-col items-center rounded-3xl border-2 bg-white p-6 text-center shadow-sm transition ${
                  isActive
                    ? "border-[#B88625] bg-[#FFFBF2]"
                    : "border-[#E6D5BC] hover:border-[#D4A843] hover:shadow-md"
                } ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F8EEDB] text-[#8B251B]">
                  {isActive ? (
                    <Loader2 size={26} className="animate-spin" />
                  ) : (
                    <Icon size={26} />
                  )}
                </div>

                <h3
                  className="mt-4 text-lg font-bold text-[#230606]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {method.label}
                </h3>

                <p className="mt-1 text-xs text-[#9B8276]">
                  {method.description}
                </p>
              </button>
            );
          })}
        </div>
      </main>

      {/* Error Modal */}
      <Modal
        open={modalOpen}
        title={modalTitle}
        onClose={closeModal}
      >
        <div className="mt-4 space-y-4">
          <p className="text-sm leading-7 text-[#6B4E46]">{modalMessage}</p>

          {unavailableItems.length > 0 && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-red-700">
                Unavailable Items
              </p>
              <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-red-700">
                {unavailableItems.map((name, index) => (
                  <li key={index}>{name}</li>
                ))}
              </ul>
            </div>
          )}

          <button
            type="button"
            onClick={closeModal}
            className="w-full rounded-xl bg-[#6E1916] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#4E1210]"
          >
            Close
          </button>
        </div>
      </Modal>
    </div>
  );
}