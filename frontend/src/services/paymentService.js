import { api } from './api'

export const paymentService = {
  getAll: () => api.get('/api/payments/'),
  updateStatus: (id, status) => api.patch(`/api/payments/${id}/`, { status }),
}
