import { createContext, useContext, useState, useEffect } from "react";
import { getCartData } from "../Helpers/cartOparation";
import { useAuth } from "./AuthContext";

export const CartContext = createContext(null);

const EMPTY_CART = {
  id: null,
  items: [],
  subtotal: "0.00",
  total: "0.00",
  has_unavailable_items: [],
  updated_at: null,
};

const normalizeCart = (payload) => {
  if (!payload) return { ...EMPTY_CART };

  // if (Array.isArray(payload)) {
  //   return {
  //     ...EMPTY_CART,
  //     items: payload,
  //   };
  // }
 console.log("Cart subtotal:", payload.subtotal?? []);

  return {
    id: payload.id ?? null,
    items:payload.items ?? [],
    subtotal: payload.subtotal ?? "0.00",
    total: payload.total ?? payload.subtotal ?? "0.00",
    has_unavailable_items: payload.has_unavailable_items ?? [],
    updated_at: payload.updated_at ?? null,
  };
};

export function CartProvider({ children }) {
  const { auth } = useAuth();

  const [cart, setCart] = useState({
    data: { ...EMPTY_CART },
    loading: false,
    error: "",
  });

  // ========== GET CART ==========
const fetchCart = async () => {
    setCart((prev) => ({ ...prev, loading: true, error: "" }));
    try {
      const data = await getCartData();
      // console.log("Fetched cart data:", data.items);
      setCart((prev) => ({
        ...prev,
        data: normalizeCart(data),
        error: "",
      }));
    } catch (err) {
      setCart((prev) => ({
        ...prev,
        error: err.message || "Failed to load cart.",
      }));
    } finally {
      setCart((prev) => ({ ...prev, loading: false }));
    }
  };

  useEffect(() => {
    if (!auth?.access) {
      setCart({ data: { ...EMPTY_CART }, loading: false, error: "" });
      return;
    }
    fetchCart();
  }, [auth?.access]);

  // ========== REMOVE CART ITEM FROM STATE ==========
  const removeCartItemFromState = (itemId) => {
    setCart((prev) => {
      const remainingItems = (prev.data?.items ?? []).filter(
        (item) => item.id !== itemId
      );

      return {
        ...prev,
        data: {
          ...prev.data,
          items: remainingItems,
          has_unavailable_items: remainingItems.some(
            (item) => item.is_available === false
          ),
        },
      };
    });
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        setCart,
        fetchCart,
        removeCartItemFromState,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);