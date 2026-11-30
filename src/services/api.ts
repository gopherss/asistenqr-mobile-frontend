import axios, { create } from 'axios';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const TOKEN_KEY = 'auth_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

const isWeb = Platform.OS === 'web';

const storageGetItem = (key: string) =>
  isWeb
    ? Promise.resolve(globalThis.localStorage?.getItem(key) ?? null)
    : SecureStore.getItemAsync(key);

const storageSetItem = (key: string, value: string) =>
  isWeb
    ? Promise.resolve(globalThis.localStorage?.setItem(key, value))
    : SecureStore.setItemAsync(key, value);

const storageDeleteItem = (key: string) =>
  isWeb
    ? Promise.resolve(globalThis.localStorage?.removeItem(key))
    : SecureStore.deleteItemAsync(key);

const API_URL = process.env.EXPO_PUBLIC_API_URL || (__DEV__
  ? 'http://localhost:3000/api'
  : 'https://web-i130fg854vd2.up-de-fra1-k8s-1.apps.run-on-seenode.com/api');

const api = create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

let isRefreshing = false;
let failedQueue: {
  resolve: (value?: unknown) => void;
  reject: (reason?: unknown) => void;
}[] = [];

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error) {
      reject(error);
    } else {
      resolve(token);
    }
  });
  failedQueue = [];
};

api.interceptors.request.use(async (config) => {
  const token = await storageGetItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      const refreshToken = await storageGetItem(REFRESH_TOKEN_KEY);

      if (!refreshToken) {
        await storageDeleteItem(TOKEN_KEY);
        return Promise.reject(error);
      }

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const { data } = await axios.post(`${API_URL}/auth/refresh`, {
          refresh_token: refreshToken,
        });

        await storageSetItem(TOKEN_KEY, data.access_token);
        await storageSetItem(REFRESH_TOKEN_KEY, data.refresh_token);

        processQueue(null, data.access_token);

        originalRequest.headers.Authorization = `Bearer ${data.access_token}`;
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        await storageDeleteItem(TOKEN_KEY);
        await storageDeleteItem(REFRESH_TOKEN_KEY);
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);

export const getToken = () => storageGetItem(TOKEN_KEY);
export const setToken = (token: string) => storageSetItem(TOKEN_KEY, token);
export const removeToken = () => storageDeleteItem(TOKEN_KEY);

export const getRefreshToken = () => storageGetItem(REFRESH_TOKEN_KEY);
export const setRefreshToken = (token: string) => storageSetItem(REFRESH_TOKEN_KEY, token);
export const removeRefreshToken = () => storageDeleteItem(REFRESH_TOKEN_KEY);

export default api;
