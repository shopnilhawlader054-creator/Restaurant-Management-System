import { api } from './api'

export const orderService = {
  getAll: () => api.get('/api/orders/'),
  create: (data) => api.post('/api/orders/', data),
  getById: (id) => api.get('/api/orders/' + id + '/'),
  cancel: (id) => api.post('/api/orders/' + id + '/cancel/'),
  update: (id, data) => api.patch('/api/orders/' + id + '/', data),
  bill: (id) => api.get('/api/orders/' + id + '/bill/'),
  billPdf: (id) => api.get('/api/orders/' + id + '/bill-pdf/'),
}