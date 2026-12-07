import { api } from './api'

export const orderService = {
  getAll: () => api.get('/api/orders/'),
  create: (data) => api.post('/api/orders/', data),
  getById: (id) => api.get('/api/orders/' + id + '/'),
}
