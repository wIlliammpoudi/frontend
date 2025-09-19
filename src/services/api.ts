import axios, { AxiosError } from 'axios';
import type { ApiResponse } from '@/types/api';
import { APP_CONFIG } from '@/utils/constants';

export const api = axios.create({
  baseURL: APP_CONFIG.api.baseURL,
  timeout: APP_CONFIG.api.timeout,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor pour ajouter le token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(APP_CONFIG.storage.accessToken);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor pour gérer les erreurs
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token expiré, essayer de refresh
      try {
        await refreshToken();
        // Retry la requête originale
        return api.request(error.config!);
      } catch (refreshError) {
        // Refresh échoué, redirect vers login
        localStorage.removeItem(APP_CONFIG.storage.accessToken);
        localStorage.removeItem(APP_CONFIG.storage.refreshToken);
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Helper pour refresh token
async function refreshToken() {
  const refreshToken = localStorage.getItem(APP_CONFIG.storage.refreshToken);
  if (!refreshToken) throw new Error('No refresh token');

  const response = await axios.post(`${APP_CONFIG.api.baseURL}/auth/refresh`, {
    refresh_token: refreshToken,
  });

  const { accessToken, refreshToken: newRefreshToken } = response.data.data;
  localStorage.setItem(APP_CONFIG.storage.accessToken, accessToken);
  localStorage.setItem(APP_CONFIG.storage.refreshToken, newRefreshToken);
}

// Helper pour les erreurs API
export function handleApiError(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const apiError = error.response?.data as ApiResponse;
    return apiError?.error || error.message;
  }
  return error instanceof Error ? error.message : 'Unknown error';
}