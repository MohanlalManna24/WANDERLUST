export type TravelCategory = 
  | 'All' 
  | 'Beach & Island' 
  | 'Mountain & Trekking' 
  | 'Cultural & Heritage' 
  | 'Wildlife & Safari' 
  | 'Luxury & Wellness' 
  | 'City Break' 
  | 'Arctic & Aurora';

export interface Review {
  id: string;
  userName: string;
  userAvatar: string;
  userLocation: string;
  rating: number;
  date: string;
  comment: string;
  tripType: 'Couple' | 'Solo' | 'Family' | 'Friends';
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  highlights: string[];
  mealsIncluded: string[];
}

export interface Destination {
  id: string;
  title: string;
  country: string;
  continent: string;
  city: string;
  category: TravelCategory;
  tagline: string;
  description: string;
  images: string[];
  featuredImage: string;
  pricePerPerson: number;
  originalPrice?: number;
  durationDays: number;
  rating: number;
  reviewsCount: number;
  featured: boolean;
  bestSeason: string;
  maxGroupSize: number;
  languages: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
  highlights: string[];
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryDay[];
  reviews: Review[];
  availableSlots: number;
  discountPercentage?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  phone?: string;
  country?: string;
  passportNumber?: string;
  memberSince: string;
  tier: 'Silver' | 'Gold' | 'Platinum';
  rewardPoints: number;
  preferredCurrency: string;
}

export type BookingStatus = 'confirmed' | 'completed' | 'cancelled' | 'pending';

export interface BookingAddon {
  id: string;
  name: string;
  price: number;
  description: string;
}

export interface Booking {
  id: string;
  bookingReference: string;
  userId: string;
  destinationId: string;
  destinationTitle: string;
  destinationCountry: string;
  destinationImage: string;
  departureDate: string;
  returnDate: string;
  adults: number;
  children: number;
  totalPrice: number;
  basePrice: number;
  selectedAddons: BookingAddon[];
  specialRequests?: string;
  status: BookingStatus;
  createdAt: string;
  paymentMethod: 'Credit Card' | 'PayPal' | 'Apple Pay' | 'Google Pay';
  paymentStatus: 'Paid' | 'Pending' | 'Refunded';
  leadTraveler: {
    fullName: string;
    email: string;
    phone: string;
  };
}

export interface FilterState {
  searchQuery: string;
  category: TravelCategory;
  minPrice: number;
  maxPrice: number;
  duration: 'all' | '1-3' | '4-7' | '8-14' | '15+';
  rating: number;
  sortBy: 'recommended' | 'price-asc' | 'price-desc' | 'rating-desc' | 'duration-desc';
}

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  inquiryType: 'general' | 'booking_help' | 'custom_tour' | 'partnership' | 'corporate';
  message: string;
  preferredContact: 'email' | 'phone';
  createdAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
}
