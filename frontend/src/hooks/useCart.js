import { useCart } from '../context/CartContext'

export function useCartHook() {
  const cart = useCart()
  return cart
}
