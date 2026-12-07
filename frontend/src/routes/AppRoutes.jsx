import { Routes, Route } from 'react-router-dom'
import CustomerLayout from '../layouts/CustomerLayout'
import AdminLayout from '../layouts/AdminLayout'
import AuthLayout from '../layouts/AuthLayout'
import Home from '../pages/customer/Home'
import FoodMenu from '../pages/customer/FoodMenu'
import FoodDetails from '../pages/customer/FoodDetails'
import Cart from '../pages/customer/Cart'
import Checkout from '../pages/customer/Checkout'
import MyOrders from '../pages/customer/MyOrders'
import OrderDetails from '../pages/customer/OrderDetails'
import Dashboard from '../pages/admin/Dashboard'
import CategoryManagement from '../pages/admin/CategoryManagement'
import FoodManagement from '../pages/admin/FoodManagement'
import TableManagement from '../pages/admin/TableManagement'
import CustomerManagement from '../pages/admin/CustomerManagement'
import OrderManagement from '../pages/admin/OrderManagement'
import PaymentManagement from '../pages/admin/PaymentManagement'
import Login from '../pages/auth/Login'
import Register from '../pages/auth/Register'
import ProtectedRoute from './ProtectedRoute'
import AdminRoute from './AdminRoute'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>
      <Route element={<CustomerLayout />}>
        <Route index element={<Home />} />
        <Route path="menu" element={<FoodMenu />} />
        <Route path="food/:id" element={<FoodDetails />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="orders" element={<MyOrders />} />
        <Route path="orders/:id" element={<OrderDetails />} />
      </Route>
      <Route element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="categories" element={<CategoryManagement />} />
        <Route path="foods" element={<FoodManagement />} />
        <Route path="tables" element={<TableManagement />} />
        <Route path="customers" element={<CustomerManagement />} />
        <Route path="orders" element={<OrderManagement />} />
        <Route path="payments" element={<PaymentManagement />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes