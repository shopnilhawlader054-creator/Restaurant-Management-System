import { api } from './api'

export const authService = {
  login: (data) => api.post('/api/accounts/login/', data),
  logout: () => api.post('/api/accounts/logout/'),
  register: (data) => api.post('/api/accounts/register/', data),
  getProfile: () => api.get('/api/accounts/auth/me/'),
  refreshToken: (refresh) => api.post('/api/accounts/token/refresh/', { refresh }),
}