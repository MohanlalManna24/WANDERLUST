import { axiosClient, simulateNetworkDelay } from './axiosClient';
import { User, ApiResponse } from '../types';
import { INITIAL_USER } from '../data/mockData';

export interface LoginPayload {
  email: string;
  password?: string;
  rememberMe?: boolean;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password?: string;
  phone?: string;
  country?: string;
}

export const authApi = {
  /**
   * User login endpoint
   * Uses real axios post if backend exists, falls back gracefully to mock
   */
  login: async (payload: LoginPayload): Promise<ApiResponse<{ user: User; token: string }>> => {
    try {
      // Try real API call
      const response = await axiosClient.post('/auth/login', payload);
      return response.data;
    } catch {
      // Graceful local emulation for client-only / demo preview
      await simulateNetworkDelay(400);

      const user: User = {
        ...INITIAL_USER,
        email: payload.email,
        name: payload.email.split('@')[0].replace('.', ' ').replace(/^./, (str) => str.toUpperCase()) || 'Alexander Wright',
      };
      const token = `jwt_wnd_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

      return {
        success: true,
        data: { user, token },
        message: 'Login successful',
        timestamp: new Date().toISOString(),
      };
    }
  },

  /**
   * User registration endpoint
   */
  register: async (payload: RegisterPayload): Promise<ApiResponse<{ user: User; token: string }>> => {
    try {
      const response = await axiosClient.post('/auth/register', payload);
      return response.data;
    } catch {
      await simulateNetworkDelay(500);

      const user: User = {
        id: `usr_${Date.now()}`,
        name: payload.name,
        email: payload.email,
        avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80`,
        phone: payload.phone || '+1 (555) 000-0000',
        country: payload.country || 'United States',
        memberSince: new Date().toISOString().split('T')[0],
        tier: 'Silver',
        rewardPoints: 500,
        preferredCurrency: 'USD',
      };
      const token = `jwt_wnd_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

      return {
        success: true,
        data: { user, token },
        message: 'Account created successfully with 500 bonus travel points!',
        timestamp: new Date().toISOString(),
      };
    }
  },

  /**
   * Update profile endpoint
   */
  updateProfile: async (userData: Partial<User>): Promise<ApiResponse<User>> => {
    try {
      const response = await axiosClient.put('/auth/profile', userData);
      return response.data;
    } catch {
      await simulateNetworkDelay(300);
      return {
        success: true,
        data: userData as User,
        message: 'Profile updated successfully',
        timestamp: new Date().toISOString(),
      };
    }
  },

  /**
   * Fetch current session info
   */
  getCurrentUser: async (): Promise<ApiResponse<User>> => {
    try {
      const response = await axiosClient.get('/auth/me');
      return response.data;
    } catch {
      await simulateNetworkDelay(200);
      return {
        success: true,
        data: INITIAL_USER,
        timestamp: new Date().toISOString(),
      };
    }
  },
};
