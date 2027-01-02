import axios from 'axios';
import { authService } from './authService';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
});

// প্রতিটি রিকোয়েস্ট পাঠানোর আগে অটোমেটিক এই ফাংশনটা চলবে
api.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem('access_token') ||
      sessionStorage.getItem('access_token');

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

function getAuthStorage() {
  if (localStorage.getItem('refresh_token') || localStorage.getItem('access_token')) {
    return localStorage;
  }
  if (sessionStorage.getItem('refresh_token') || sessionStorage.getItem('access_token')) {
    return sessionStorage;
  }
  return localStorage; // ডিফল্ট
}

function clearAuthTokens() {
  const keys = ['access_token', 'refresh_token'];

  [localStorage, sessionStorage].forEach((storage) => {
    keys.forEach((key) => {
      try {
        storage.removeItem(key);
      } catch {
        // storage blocked/unavailable থাকলে ignore
      }
    });
  });
}

// Single-flight lock: একসাথে একাধিক 401/403 এলেও refresh কল যাবে মাত্র ১টা
let refreshPromise = null;

async function refreshAccessToken() {
  if (refreshPromise) {
    return refreshPromise;
  }

  refreshPromise = (async () => {
    const storage = getAuthStorage();
    const refreshToken = storage.getItem('refresh_token');

    if (!refreshToken) {
      throw new Error('Refresh token missing');
    }

    // Circular import ও infinite loop এড়াতে আলাদা axios কল
    const refreshResponse = await authService.refreshToken(refreshToken);
    // console.log('REFRESH RAW RESPONSE:', refreshResponse?.status, refreshResponse?.data);

    const newAccessToken = refreshResponse?.data?.access;
    if (!newAccessToken) {
      throw new Error('New access token missing in refresh response');
    }

    storage.setItem('access_token', newAccessToken);

    if (refreshResponse?.data?.refresh) {
      storage.setItem('refresh_token', refreshResponse.data.refresh);
    }
          // #value pass to  the refreshPromise
    return newAccessToken;
  })();

  try {
    // value pass to  the refreshAccessToken 
    return await refreshPromise;
  } finally {
    refreshPromise = null;
  }
}

// 2. Response interceptor: 401/403 এলে refresh token দিয়ে নতুন access_token আনা ও রি-ট্রাই করা
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;

    if (
      (status === 401 || status === 403) &&
      originalRequest &&
      !originalRequest._retry
    ) {
      const isAuthEndpoint =
        originalRequest.url?.includes('/api/accounts/login/') ||
        originalRequest.url?.includes('/api/accounts/register/') ||
        originalRequest.url?.includes('/api/accounts/token/refresh/');

      if (isAuthEndpoint) {
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      try {
        const newAccessToken = await refreshAccessToken();

        originalRequest.headers = originalRequest.headers || {};
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        return api(originalRequest);
      } catch (refreshError) {
        console.error(
          'REFRESH FAILED:',
          refreshError?.response?.status,
          refreshError?.response?.data || refreshError?.message,
          refreshError
        );
        clearAuthTokens();
        // ডিবাগ শেষ না হওয়া পর্যন্ত চাইলে নিচের লাইনটা সাময়িক কমেন্ট করে রাখতে পারো
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);





















