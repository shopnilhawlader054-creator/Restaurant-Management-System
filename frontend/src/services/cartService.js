import { api } from './api'

export const cartService = {
  getAll: () => api.get('/api/cart/'),
  add: (data) => api.post('/api/cart/', data),
  update: (id, data) => api.put('/api/cart/' + id + '/', data),
  delete: (id) => api.delete('/api/cart/' + id + '/'),
}
