import { api } from './api'

export const cartService = {

  getCart: () => api.get('/api/cart/'),

  addItem: (data) => api.post('/api/cart/items/', data),

  updateItem: (itemId, data) => api.patch(`/api/cart/items/${itemId}/`, data),

  deleteItem: (itemId) => api.delete(`/api/cart/items/${itemId}/`),
  clearCart: () => api.delete('/api/cart/clear/'),
}