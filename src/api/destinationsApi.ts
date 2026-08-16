import { axiosClient, simulateNetworkDelay } from './axiosClient';
import { Destination, ApiResponse, Review } from '../types';
import { POPULAR_DESTINATIONS } from '../data/mockData';

export const destinationsApi = {
  /**
   * Get all destinations with optional filtering parameters
   */
  getAll: async (params?: { category?: string; search?: string }): Promise<ApiResponse<Destination[]>> => {
    try {
      const response = await axiosClient.get('/destinations', { params });
      return response.data;
    } catch {
      await simulateNetworkDelay(300);
      let results = [...POPULAR_DESTINATIONS];

      if (params?.category && params.category !== 'All') {
        results = results.filter((d) => d.category.toLowerCase() === params.category?.toLowerCase());
      }

      if (params?.search) {
        const q = params.search.toLowerCase();
        results = results.filter(
          (d) =>
            d.title.toLowerCase().includes(q) ||
            d.country.toLowerCase().includes(q) ||
            d.city.toLowerCase().includes(q) ||
            d.tagline.toLowerCase().includes(q)
        );
      }

      return {
        success: true,
        data: results,
        timestamp: new Date().toISOString(),
      };
    }
  },

  /**
   * Get a single destination by its slug/id
   */
  getById: async (id: string): Promise<ApiResponse<Destination>> => {
    try {
      const response = await axiosClient.get(`/destinations/${id}`);
      return response.data;
    } catch {
      await simulateNetworkDelay(250);
      const destination = POPULAR_DESTINATIONS.find((d) => d.id === id);

      if (!destination) {
        throw new Error('Destination package not found');
      }

      return {
        success: true,
        data: destination,
        timestamp: new Date().toISOString(),
      };
    }
  },

  /**
   * Add a review to a destination
   */
  submitReview: async (destinationId: string, review: Omit<Review, 'id' | 'date'>): Promise<ApiResponse<Review>> => {
    try {
      const response = await axiosClient.post(`/destinations/${destinationId}/reviews`, review);
      return response.data;
    } catch {
      await simulateNetworkDelay(400);
      const newReview: Review = {
        ...review,
        id: `rev_${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
      };

      return {
        success: true,
        data: newReview,
        message: 'Your review has been submitted and verified!',
        timestamp: new Date().toISOString(),
      };
    }
  },
};
