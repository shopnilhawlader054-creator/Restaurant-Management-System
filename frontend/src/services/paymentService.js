import { api } from './api'

export const paymentService = {
  getAll: () => api.get('/api/payments/'),
  create: (data) => api.post('/api/payments/', data),
}
