import axios, { AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';

// Base API configuration
// Set VITE_API_BASE_URL in .env if connecting to a real production REST backend
const API_BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env && (import.meta.env as any).VITE_API_BASE_URL) || '/api';


export const axiosClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request Interceptor: Attach Auth Token if user is logged in
axiosClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('wanderlust_auth_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle errors & format responses
axiosClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => {
    if (error.response) {
      // Server responded with a status code outside of 2xx range
      if (error.response.status === 401) {
        // Handle unauthenticated state (e.g. token expired)
        console.warn('Session expired or unauthorized. Please re-authenticate.');
      }
    }
    return Promise.reject(error);
  }
);

// Helper for simulated network delay when running in demo/mock mode
export const simulateNetworkDelay = async (ms: number = 350): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};
