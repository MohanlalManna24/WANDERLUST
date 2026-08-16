import { axiosClient, simulateNetworkDelay } from './axiosClient';
import { Booking, ApiResponse } from '../types';
import { INITIAL_BOOKINGS } from '../data/mockData';

export const bookingsApi = {
  /**
   * Get all bookings for the logged-in user
   */
  getUserBookings: async (userId: string): Promise<ApiResponse<Booking[]>> => {
    try {
      const response = await axiosClient.get(`/bookings/user/${userId}`);
      return response.data;
    } catch {
      await simulateNetworkDelay(300);
      const savedBookings = localStorage.getItem('wanderlust_user_bookings');
      const bookings: Booking[] = savedBookings ? JSON.parse(savedBookings) : INITIAL_BOOKINGS;

      return {
        success: true,
        data: bookings,
        timestamp: new Date().toISOString(),
      };
    }
  },

  /**
   * Create a new booking
   */
  createBooking: async (bookingData: Omit<Booking, 'id' | 'bookingReference' | 'createdAt'>): Promise<ApiResponse<Booking>> => {
    try {
      const response = await axiosClient.post('/bookings', bookingData);
      return response.data;
    } catch {
      await simulateNetworkDelay(600);
      const newBooking: Booking = {
        ...bookingData,
        id: `bkg_${Date.now()}`,
        bookingReference: `WND-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString(),
      };

      // Save locally
      const savedBookings = localStorage.getItem('wanderlust_user_bookings');
      const currentList: Booking[] = savedBookings ? JSON.parse(savedBookings) : INITIAL_BOOKINGS;
      const updatedList = [newBooking, ...currentList];
      localStorage.setItem('wanderlust_user_bookings', JSON.stringify(updatedList));

      return {
        success: true,
        data: newBooking,
        message: 'Your booking has been confirmed! E-ticket issued.',
        timestamp: new Date().toISOString(),
      };
    }
  },

  /**
   * Cancel an existing booking
   */
  cancelBooking: async (bookingId: string): Promise<ApiResponse<{ id: string; status: string }>> => {
    try {
      const response = await axiosClient.patch(`/bookings/${bookingId}/cancel`);
      return response.data;
    } catch {
      await simulateNetworkDelay(400);

      const savedBookings = localStorage.getItem('wanderlust_user_bookings');
      const currentList: Booking[] = savedBookings ? JSON.parse(savedBookings) : INITIAL_BOOKINGS;
      const updatedList = currentList.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' as const } : b));
      localStorage.setItem('wanderlust_user_bookings', JSON.stringify(updatedList));

      return {
        success: true,
        data: { id: bookingId, status: 'cancelled' },
        message: 'Booking cancelled. Refund request initiated.',
        timestamp: new Date().toISOString(),
      };
    }
  },

  /**
   * Modify dates or traveler special requests
   */
  modifyBooking: async (bookingId: string, updates: Partial<Booking>): Promise<ApiResponse<Booking>> => {
    try {
      const response = await axiosClient.put(`/bookings/${bookingId}`, updates);
      return response.data;
    } catch {
      await simulateNetworkDelay(400);

      const savedBookings = localStorage.getItem('wanderlust_user_bookings');
      const currentList: Booking[] = savedBookings ? JSON.parse(savedBookings) : INITIAL_BOOKINGS;
      let modified: Booking | null = null;
      const updatedList = currentList.map((b) => {
        if (b.id === bookingId) {
          modified = { ...b, ...updates };
          return modified;
        }
        return b;
      });

      if (modified) {
        localStorage.setItem('wanderlust_user_bookings', JSON.stringify(updatedList));
      }

      return {
        success: true,
        data: modified || (updates as Booking),
        message: 'Trip itinerary updated successfully.',
        timestamp: new Date().toISOString(),
      };
    }
  },
};
