import { create } from 'zustand';
import { User } from '../types';
import { authApi, LoginPayload, RegisterPayload } from '../api/authApi';
import { INITIAL_USER } from '../data/mockData';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  login: (payload: LoginPayload) => Promise<boolean>;
  register: (payload: RegisterPayload) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<boolean>;
  demoLogin: (role?: 'user' | 'vip') => void;
  clearError: () => void;
}

// Initial hydration from localStorage
const getInitialState = () => {
  const token = localStorage.getItem('wanderlust_auth_token');
  const storedUser = localStorage.getItem('wanderlust_user');

  if (token && storedUser) {
    try {
      return {
        user: JSON.parse(storedUser) as User,
        token,
        isAuthenticated: true,
      };
    } catch {
      localStorage.removeItem('wanderlust_auth_token');
      localStorage.removeItem('wanderlust_user');
    }
  }

  // Default to pre-authenticated demo state for instant rich experience,
  // while allowing user to toggle or test logout & login seamlessly
  return {
    user: INITIAL_USER,
    token: 'jwt_demo_token_alexander_wright',
    isAuthenticated: true,
  };
};

const initial = getInitialState();

export const useAuthStore = create<AuthState>((set, get) => ({
  user: initial.user,
  token: initial.token,
  isAuthenticated: initial.isAuthenticated,
  isLoading: false,
  error: null,

  login: async (payload: LoginPayload) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authApi.login(payload);
      if (response.success && response.data) {
        const { user, token } = response.data;
        localStorage.setItem('wanderlust_auth_token', token);
        localStorage.setItem('wanderlust_user', JSON.stringify(user));
        set({ user, token, isAuthenticated: true, isLoading: false, error: null });
        return true;
      }
      set({ isLoading: false, error: response.message || 'Login failed' });
      return false;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Invalid credentials';
      set({ isLoading: false, error: message });
      return false;
    }
  },

  register: async (payload: RegisterPayload) => {
    set({ isLoading: true, error: null });
    try {
      const response = await authApi.register(payload);
      if (response.success && response.data) {
        const { user, token } = response.data;
        localStorage.setItem('wanderlust_auth_token', token);
        localStorage.setItem('wanderlust_user', JSON.stringify(user));
        set({ user, token, isAuthenticated: true, isLoading: false, error: null });
        return true;
      }
      set({ isLoading: false, error: response.message || 'Registration failed' });
      return false;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Registration failed';
      set({ isLoading: false, error: message });
      return false;
    }
  },

  logout: () => {
    localStorage.removeItem('wanderlust_auth_token');
    localStorage.removeItem('wanderlust_user');
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,
    });
  },

  updateProfile: async (data: Partial<User>) => {
    const currentUser = get().user;
    if (!currentUser) return false;

    set({ isLoading: true });
    try {
      const updated = { ...currentUser, ...data };
      await authApi.updateProfile(updated);
      localStorage.setItem('wanderlust_user', JSON.stringify(updated));
      set({ user: updated, isLoading: false });
      return true;
    } catch {
      set({ isLoading: false });
      return false;
    }
  },

  demoLogin: (role = 'user') => {
    const demoUser: User = role === 'vip' 
      ? {
          ...INITIAL_USER,
          tier: 'Platinum',
          rewardPoints: 48500,
          name: 'Lady Genevieve Sterling',
          email: 'genevieve.sterling@wanderlust.com',
        }
      : INITIAL_USER;

    const token = 'jwt_demo_token_' + Date.now();
    localStorage.setItem('wanderlust_auth_token', token);
    localStorage.setItem('wanderlust_user', JSON.stringify(demoUser));
    set({
      user: demoUser,
      token,
      isAuthenticated: true,
      isLoading: false,
      error: null,
    });
  },

  clearError: () => set({ error: null }),
}));
