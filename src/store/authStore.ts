import { create } from 'zustand';
import { User } from '../types';
import { authService } from '../services/authService';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, firstName?: string, lastName?: string) => Promise<void>;
  logout: () => void;
  loadUser: () => Promise<void>;
  updateProfile: (data: { firstName?: string; lastName?: string; phone?: string }) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: authService.isAuthenticated(),
  loading: false,

  login: async (email: string, password: string) => {
    set({ loading: true });
    try {
      const data = await authService.login({ email, password });
      set({ user: data.user, isAuthenticated: true, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  register: async (email: string, password: string, firstName?: string, lastName?: string) => {
    set({ loading: true });
    console.log('[AuthStore] Registering user:', { email, firstName, lastName });
    try {
      const data = await authService.register({ email, password, firstName, lastName });
      console.log('[AuthStore] Registration successful:', data);
      set({ user: data.user, isAuthenticated: true, loading: false });
    } catch (error) {
      console.error('[AuthStore] Registration failed:', error);
      set({ loading: false });
      throw error;
    }
  },

  logout: () => {
    authService.logout();
    set({ user: null, isAuthenticated: false });
  },

  loadUser: async () => {
    if (!authService.isAuthenticated()) return;
    set({ loading: true });
    try {
      const user = await authService.getCurrentUser();
      set({ user, isAuthenticated: true, loading: false });
    } catch (error) {
      set({ isAuthenticated: false, loading: false });
    }
  },

  updateProfile: async (data: { firstName?: string; lastName?: string; phone?: string }) => {
    set({ loading: true });
    try {
      const updatedUser = await authService.updateProfile(data);
      set({ user: updatedUser.user, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },
}));

