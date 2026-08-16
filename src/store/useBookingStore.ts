import { create } from 'zustand';
import { Booking, Destination } from '../types';
import { bookingsApi } from '../api/bookingsApi';
import { INITIAL_BOOKINGS } from '../data/mockData';

interface BookingState {
  bookings: Booking[];
  isLoading: boolean;
  isBookingModalOpen: boolean;
  selectedDestination: Destination | null;
  error: string | null;

  // Actions
  fetchUserBookings: (userId: string) => Promise<void>;
  createBooking: (bookingData: Omit<Booking, 'id' | 'bookingReference' | 'createdAt'>) => Promise<Booking | null>;
  cancelBooking: (bookingId: string) => Promise<boolean>;
  modifyBooking: (bookingId: string, updates: Partial<Booking>) => Promise<boolean>;
  openBookingModal: (destination: Destination) => void;
  closeBookingModal: () => void;
}

export const useBookingStore = create<BookingState>((set, get) => ({
  bookings: INITIAL_BOOKINGS,
  isLoading: false,
  isBookingModalOpen: false,
  selectedDestination: null,
  error: null,

  fetchUserBookings: async (userId: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await bookingsApi.getUserBookings(userId);
      if (response.success) {
        set({ bookings: response.data, isLoading: false });
      }
    } catch {
      set({ isLoading: false, error: 'Failed to fetch bookings' });
    }
  },

  createBooking: async (bookingData) => {
    set({ isLoading: true, error: null });
    try {
      const response = await bookingsApi.createBooking(bookingData);
      if (response.success && response.data) {
        set((state) => ({
          bookings: [response.data, ...state.bookings],
          isLoading: false,
        }));
        return response.data;
      }
      set({ isLoading: false });
      return null;
    } catch {
      set({ isLoading: false, error: 'Failed to complete booking' });
      return null;
    }
  },

  cancelBooking: async (bookingId: string) => {
    set({ isLoading: true });
    try {
      const response = await bookingsApi.cancelBooking(bookingId);
      if (response.success) {
        set((state) => ({
          bookings: state.bookings.map((b) =>
            b.id === bookingId ? { ...b, status: 'cancelled' as const } : b
          ),
          isLoading: false,
        }));
        return true;
      }
      set({ isLoading: false });
      return false;
    } catch {
      set({ isLoading: false });
      return false;
    }
  },

  modifyBooking: async (bookingId: string, updates: Partial<Booking>) => {
    set({ isLoading: true });
    try {
      const response = await bookingsApi.modifyBooking(bookingId, updates);
      if (response.success && response.data) {
        set((state) => ({
          bookings: state.bookings.map((b) =>
            b.id === bookingId ? { ...b, ...response.data } : b
          ),
          isLoading: false,
        }));
        return true;
      }
      set({ isLoading: false });
      return false;
    } catch {
      set({ isLoading: false });
      return false;
    }
  },

  openBookingModal: (destination: Destination) => {
    set({ selectedDestination: destination, isBookingModalOpen: true });
  },

  closeBookingModal: () => {
    set({ isBookingModalOpen: false, selectedDestination: null });
  },
}));
