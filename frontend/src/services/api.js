import axios from 'axios';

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
  withCredentials: true,
  headers: { Accept: 'application/json' },
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const detail = error.response?.data?.detail;
    const isClientError = status >= 400 && status < 500 && status !== 404;
    const message = isClientError && typeof detail === 'string' ? detail : UNAVAILABLE_MESSAGE;

    return Promise.reject(new ApiError(message, status));
  },
);
