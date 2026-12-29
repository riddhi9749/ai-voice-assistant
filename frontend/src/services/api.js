import axios from 'axios';
import { tokenService } from '@/services/tokenService';

const UNAVAILABLE_MESSAGE = 'We could not reach the service. Check your connection and try again in a few minutes.';

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  timeout: 20_000,
  headers: { Accept: 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = tokenService.get();
  if (token) config.headers.set('Authorization', `Bearer ${token}`);
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const detail = error.response?.data?.detail;
    const isClientError = status >= 400 && status < 500 && status !== 404;
    const message = isClientError && typeof detail === 'string' ? detail : UNAVAILABLE_MESSAGE;

    const token = tokenService.get();
    const sentToken = error.config?.headers?.get?.('Authorization');
    if (status === 401 && token && sentToken === `Bearer ${token}`) tokenService.clear();

    return Promise.reject(new ApiError(message, status));
  },
);
