import axios from 'axios'
import { authService } from './authService';
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
})
// প্রতিটি রিকোয়েস্ট পাঠানোর আগে অটোমেটিক এই ফাংশনটা চলবে
api.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem("access_token") ||
      sessionStorage.getItem("access_token");

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);


// ২. Response interceptor (ফেরার পর — request.use-এর বাইরে ও নিচে)
api.interceptors.response.use(
  (response) => response,
  (error) => {

    if (error.response?.status === 401) {
      // Handle unauthorized error (e.g., redirect to login page)
       const response= api.refreshToken()
    }
    return Promise.reject(error);
  })