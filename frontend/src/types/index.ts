// Core trip types
export interface TripFormData {
  destination: string
  duration: number
  budget: number
  startingLocation: string
  interests: Interest[]
  travelStyle: TravelStyle
  pace: Pace
}

export interface Interest {
  id: string
  name: string
  icon: string
}

export type TravelStyle = 'budget' | 'standard' | 'luxury'
export type Pace = 'relaxed' | 'balanced' | 'packed'

// Generated trip types
export interface Trip {
  id: string
  userId: string
  formData: TripFormData
  itinerary: DayPlan[]
  budgetBreakdown: BudgetBreakdown
  routeOptimization: RouteOptimization
  createdAt: string
  updatedAt: string
  status: 'draft' | 'generated' | 'saved'
}

export interface DayPlan {
  day: number
  date: string
  activities: Activity[]
  totalEstimatedCost: number
  totalTravelTime: number
  summary: string
}

export interface Activity {
  id: string
  name: string
  type: ActivityType
  description: string
  duration: number // in minutes
  estimatedCost: number
  location: Location
  timeSlot: string
  rating?: number
  tips?: string[]
  alternatives?: Activity[]
}

export type ActivityType = 
  | 'attraction' 
  | 'restaurant' 
  | 'transport' 
  | 'accommodation' 
  | 'shopping' 
  | 'entertainment' 
  | 'nature' 
  | 'culture'

export interface Location {
  name: string
  address: string
  coordinates: {
    lat: number
    lng: number
  }
  openingHours?: string
  website?: string
  phone?: string
}

export interface BudgetBreakdown {
  totalBudget: number
  estimatedTotal: number
  categories: {
    accommodation: BudgetCategory
    food: BudgetCategory
    transport: BudgetCategory
    attractions: BudgetCategory
    shopping: BudgetCategory
    miscellaneous: BudgetCategory
  }
  buffer: number
  isOverBudget: boolean
  recommendations?: string[]
}

export interface BudgetCategory {
  allocated: number
  estimated: number
  percentage: number
}

export interface RouteOptimization {
  summary: {
    totalDistance: number
    totalTravelTime: number
    optimizationScore: number
  }
  dailyRoutes: DailyRoute[]
  recommendations: string[]
}

export interface DailyRoute {
  day: number
  route: RoutePoint[]
  totalDistance: number
  totalTravelTime: number
  efficiency: number
}

export interface RoutePoint {
  location: Location
  order: number
  travelTimeFromPrevious: number
  distanceFromPrevious: number
}

// User types
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  preferences: UserPreferences
  createdAt: string
  updatedAt: string
}

export interface UserPreferences {
  defaultTravelStyle: TravelStyle
  defaultPace: Pace
  interests: Interest[]
  currency: string
  language: string
}

// API response types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface TripGenerationResponse {
  trip: Trip
  alternatives?: Trip[]
}

// Form validation types
export interface FormErrors {
  [key: string]: string | undefined
}

// UI state types
export interface LoadingState {
  isLoading: boolean
  message?: string
}

export interface PaginationState {
  page: number
  limit: number
  total: number
}

// Filter and search types
export interface TripFilters {
  destination?: string
  duration?: {
    min: number
    max: number
  }
  budget?: {
    min: number
    max: number
  }
  travelStyle?: TravelStyle
  interests?: string[]
  dateRange?: {
    start: string
    end: string
  }
}

// Export and sharing types
export interface ExportOptions {
  format: 'pdf' | 'json' | 'csv'
  includeDetails: boolean
  includeMap: boolean
  includeBudget: boolean
}

export interface ShareOptions {
  platform: 'email' | 'link' | 'social'
  permissions: 'view' | 'edit'
  expiresAt?: string
}

// Map types
export interface MapMarker {
  id: string
  position: {
    lat: number
    lng: number
  }
  title: string
  type: ActivityType
  icon: string
  info: string
}

export interface MapRoute {
  points: MapMarker[]
  polyline: string
  distance: number
  duration: number
}

// Notification types
export interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message: string
  timestamp: string
  read: boolean
  action?: {
    label: string
    url: string
  }
}

// Constants
export const INTERESTS: Interest[] = [
  { id: 'nature', name: 'Nature & Outdoors', icon: '🌲' },
  { id: 'food', name: 'Food & Cuisine', icon: '🍽️' },
  { id: 'culture', name: 'Culture & Arts', icon: '🎭' },
  { id: 'nightlife', name: 'Nightlife', icon: '🌃' },
  { id: 'adventure', name: 'Adventure', icon: '🎢' },
  { id: 'shopping', name: 'Shopping', icon: '🛍️' },
  { id: 'history', name: 'History', icon: '🏛️' },
  { id: 'wellness', name: 'Wellness & Relaxation', icon: '🧘' },
]

export const TRAVEL_STYLES = [
  { value: 'budget', label: 'Budget', description: 'Affordable options and local experiences' },
  { value: 'standard', label: 'Standard', description: 'Balance of comfort and cost' },
  { value: 'luxury', label: 'Luxury', description: 'Premium experiences and accommodations' },
] as const

export const PACE_OPTIONS = [
  { value: 'relaxed', label: 'Relaxed', description: 'Fewer activities, more free time' },
  { value: 'balanced', label: 'Balanced', description: 'Good mix of activities and rest' },
  { value: 'packed', label: 'Packed', description: 'Maximum activities and experiences' },
] as const
