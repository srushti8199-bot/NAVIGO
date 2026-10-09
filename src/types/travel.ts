export interface Activity {
  id: string;
  time: string;
  title: string;
  description: string;
  category: 'sightseeing' | 'food' | 'culture' | 'transit' | 'relaxation' | 'adventure';
  location: string;
  duration: string;
  cost: number;
  currency: string;
  isVerified: boolean;
  rating: number;
  reviewCount: number;
  lat: number;
  lng: number;
  image?: string;
  bookingRef?: string;
}

export interface ItineraryDay {
  dayNumber: number;
  date: string;
  title: string;
  theme: string;
  weather: {
    temp: number;
    condition: string;
    icon: string;
  };
  totalEstimatedCost: number;
  walkingDistanceKm: number;
  activities: Activity[];
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  region: string;
  tagline: string;
  description: string;
  imageUrl: string;
  rating: number;
  reviews: number;
  matchScore: number;
  estimatedCostPerDay: number;
  currency: string;
  bestSeason: string;
  flightTimeFromHome: string;
  tags: string[];
  trending: boolean;
}

export interface BookingPass {
  id: string;
  type: 'flight' | 'hotel' | 'activity' | 'train';
  title: string;
  subtitle: string;
  provider: string;
  confirmationCode: string;
  date: string;
  time?: string;
  departureAirport?: string;
  arrivalAirport?: string;
  seatOrRoom?: string;
  gateOrFloor?: string;
  terminal?: string;
  status: 'confirmed' | 'boarding' | 'completed' | 'on_schedule';
  qrData: string;
  pricePaid: number;
  currency: string;
  savedAmount: number;
}

export interface PriceAlert {
  id: string;
  route: string;
  currentPrice: number;
  originalPrice: number;
  dropPercentage: number;
  prediction: 'lowest_now' | 'may_drop' | 'rising_soon';
  confidence: number;
  airlines: string[];
  expiresInDays: number;
}

export interface TravelAdvisory {
  country: string;
  visaStatus: string;
  visaRequirement: string;
  passportValidity: string;
  currency: string;
  exchangeRate: string;
  safetyLevel: 'Level 1: Normal' | 'Level 2: Exercise Caution';
  emergencyNumber: string;
  healthMandates: string;
  tippingCulture: string;
  transitTip: string;
}

export type ScreenId = 
  | 'splash'
  | 'onboarding'
  | 'discover'
  | 'planner'
  | 'itinerary'
  | 'price_compare'
  | 'wallet'
  | 'verified_info'
  | 'profile';
