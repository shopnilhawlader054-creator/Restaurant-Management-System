// CheckoutContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import { getAllOrders } from "../Helpers/orderOperation";
import { useAuth } from "./AuthContext";

const CheckoutContext = createContext(null);

const normalizeList = (payload) =>
  Array.isArray(payload) ? payload : payload?.results ?? [];

export function CheckoutProvider({ children }) {
  const { auth } = useAuth();

  const [orders, setOrders] = useState({
    data: [],
    loading: false,
    error: "",
  });

  // ========== GET ALL ORDERS ==========
  const fetchOrders = async () => {
    setOrders((prev) => ({ ...prev, loading: true, error: "" }));
    try {
      const data = await getAllOrders();
      setOrders({
        data: normalizeList(data),
        loading: false,
        error: "",
      });
    } catch (err) {
      setOrders((prev) => ({
        ...prev,
        loading: false,
        error: err.message,
      }));
    }
  };

  useEffect(() => {
    if (!auth?.access) {
      setOrders({ data: [], loading: false, error: "" });
      return;
    }
    fetchOrders();
  }, [auth?.access]);

  return (
    <CheckoutContext.Provider
      value={{
        orders,
        setOrders,
        fetchOrders,
      }}
    >
      {children}
    </CheckoutContext.Provider>
  );
}

export function useCheckout() {
  const context = useContext(CheckoutContext);
  if (!context) {
    throw new Error("useCheckout must be used within a CheckoutProvider");
  }
  return context;
}