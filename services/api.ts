import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

// Якщо Android емулятор: 'http://10.0.2.2:8000/api'
// Якщо iPhone або реальний телефон: 'http://ur_ip:8000/api'
const API_URL = '2a09:bac2:5866:26e6::3e0:4100/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Автоматичне додавання токена
api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});