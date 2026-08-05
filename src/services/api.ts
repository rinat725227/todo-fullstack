import axios from 'axios';
import { Platform } from 'react-native';
import { getToken, removeToken } from './auth.service';

const BASE_URL = Platform.select({
  ios: 'http://localhost:3000',
  android: 'http://10.0.2.2:3000',
  default: 'http://localhost:3000',
});

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

api.interceptors.request.use(async (config) => {
  const token = await getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401 && !error.config?.url?.includes('/auth/')) {
      await removeToken();
    }
    return Promise.reject(error);
  },
);

/**
 * Извлекает читаемое сообщение об ошибке из ответа axios
 */
export const extractError = (err: any): string => {
  if (!err) return 'Неизвестная ошибка';

  // Нет сети
  if (err.message === 'Network Error') {
    return 'Нет соединения с сервером';
  }
  if (err.code === 'ECONNABORTED') {
    return 'Превышено время ожидания';
  }

  const data = err.response?.data;
  if (!data) return err.message || 'Что-то пошло не так';

  // NestJS validation: { message: string | string[], statusCode, error }
  if (Array.isArray(data.message)) {
    return data.message.join('\n');
  }
  if (typeof data.message === 'string') {
    return data.message;
  }
  if (typeof data === 'string') {
    return data;
  }

  return 'Что-то пошло не так';
};

export default api;
