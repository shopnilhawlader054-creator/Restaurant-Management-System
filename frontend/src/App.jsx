import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { CheckoutProvider } from './context/CheckoutContext'

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <CheckoutProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </CheckoutProvider>
      </CartProvider>
    </AuthProvider>
  )
}

export default App