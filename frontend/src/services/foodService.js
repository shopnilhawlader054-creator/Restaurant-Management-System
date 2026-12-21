import { api } from './api'

export const foodService = {
  getAll: () => api.get('/api/foods/'),
  create: (data) => api.post('/api/foods/', data),
  update: (id, data) => api.put('/api/foods/' + id + '/', data),
  delete: (id) => api.delete('/api/foods/' + id + '/'),
  patch: (id, data) => api.patch('/api/foods/' + id + '/', data),
}
