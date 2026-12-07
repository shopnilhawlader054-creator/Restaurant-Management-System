import { api } from './api'

export const authService = {
  login: (data) => api.post('/api/accounts/auth/login/', data),
  logout: () => api.post('/api/accounts/auth/logout/'),
  register: (data) => api.post('/api/accounts/users/', data),
  getProfile: () => api.get('/api/accounts/auth/me/'),
}
