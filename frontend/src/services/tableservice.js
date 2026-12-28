import { api } from './api'

export const tableService = {
  getAll: () => api.get('/api/tables/'),
  create: (data) => api.post('/api/tables/', data),
  getById: (id) => api.get('/api/tables/' + id + '/'),
  update: (id, data) => api.put('/api/tables/' + id + '/', data),
  delete: (id) => api.delete('/api/tables/' + id + '/'),
  updateStatus: (id, data) => api.patch('/api/tables/' + id + '/', data),
}