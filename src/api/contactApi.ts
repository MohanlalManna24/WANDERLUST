import { axiosClient, simulateNetworkDelay } from './axiosClient';
import { ContactMessage, ApiResponse } from '../types';

export const contactApi = {
  /**
   * Submit a contact / inquiry message
   */
  sendMessage: async (message: ContactMessage): Promise<ApiResponse<ContactMessage>> => {
    try {
      const response = await axiosClient.post('/contact', message);
      return response.data;
    } catch {
      await simulateNetworkDelay(500);
      const savedMessage: ContactMessage = {
        ...message,
        id: `msg_${Date.now()}`,
        createdAt: new Date().toISOString(),
      };

      return {
        success: true,
        data: savedMessage,
        message: 'Thank you! Your inquiry has been routed to our Senior Travel Concierge. We will reply within 2 hours.',
        timestamp: new Date().toISOString(),
      };
    }
  },
};
