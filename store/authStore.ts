import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { router, Href } from 'expo-router';
import { api } from '../services/api';
import { IUser, ILoginRequest, IAuthResponse } from '../types';

interface AuthState {
  user: IUser | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  
  login: (data: ILoginRequest) => Promise<void>;
  register: (data: ILoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  loadUser: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: false,
  error: null,

  login: async (loginData) => {
    set({ isLoading: true, error: null });
    try {
      // const response = await api.post<IAuthResponse>('/auth/login', loginData);
      // const { token, user } = response.data;
      // await SecureStore.setItemAsync('token', token);
      // set({ token, user, isLoading: false });
      // router.replace('/chat' as Href);
      
      // ТИМЧАСОВА ЗАГЛУШКА
      await new Promise(r => setTimeout(r, 1000));
      
      const fakeUser = { id: '1', email: loginData.email };
      const fakeToken = 'fake-jwt-token-login';

      await SecureStore.setItemAsync('token', fakeToken);
      set({ token: fakeToken, user: fakeUser, isLoading: false });

      // Перехід в чат
      router.replace('/chat' as Href);
    } catch (e: any) {
      console.error('Login error:', e);
      set({ isLoading: false, error: e.response?.data?.message || 'Невірний логін або пароль' });
    }
  },

  register: async (registerData) => {
    set({ isLoading: true, error: null });
    try {
      // Якщо що бекенд після реєстрації одразу вертає токен
      // Якщо ні - то тут треба просто перекидати на логін
      // const response = await api.post<IAuthResponse>('/auth/register', registerData);
      
      // const { token, user } = response.data;
      // await SecureStore.setItemAsync('token', token);
      // set({ token, user, isLoading: false });
      // router.replace('/chat' as Href);
      
      // ТИМЧАСОВА ЗАГЛУШКА
      await new Promise(r => setTimeout(r, 1000)); // Імітуємо затримку
      const fakeUser = { id: '1', email: registerData.email };
      const fakeToken = 'fake-jwt-token';
      set({ token: fakeToken, user: fakeUser, isLoading: false });
      router.replace('/chat' as Href);
      return; 
      // (Видалити цей блок, коли буде сервер!)
      
    } catch (e: any) {
      console.error('Register error:', e);
      set({ isLoading: false, error: e.response?.data?.message || 'Помилка реєстрації' });
    }
  },

  logout: async () => {
    await SecureStore.deleteItemAsync('token');
    set({ user: null, token: null });
    router.replace('/auth/login' as Href);
  },

  loadUser: async () => {
    set({ isLoading: true });
    const token = await SecureStore.getItemAsync('token');
    if (token) {
      try {
        const response = await api.get<IUser>('/profiles/me'); 
        set({ token, user: response.data, isLoading: false });
        router.replace('/chat' as Href);
      } catch (e) {
        await SecureStore.deleteItemAsync('token');
        set({ token: null, user: null, isLoading: false });
      }
    } else {
      set({ isLoading: false });
    }
  },
}));