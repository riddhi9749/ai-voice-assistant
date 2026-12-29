import { api } from '@/services/api';

export const authService = {
  login: async ({ email, password }) => {
    const { data } = await api.post('/auth/login', { email, password });
    return data;
  },
  register: async ({ name, email, language, password }) => {
    const { data } = await api.post('/auth/register', { name, email, language, password });
    return data;
  },
  getProfile: async ({ signal } = {}) => {
    const { data } = await api.get('/auth/profile', { signal });
    return data;
  },
};
