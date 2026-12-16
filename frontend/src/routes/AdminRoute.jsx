import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function AdminRoute({ children }) {
  const { auth } = useAuth()
  const isAdmin = auth.user?.role?.toUpperCase() === 'ADMIN'
  if (!isAdmin) {
    return <Navigate to="/" replace />
  }
  return children || <Outlet />
}

export default AdminRoute
