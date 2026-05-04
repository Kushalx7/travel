// Backend-specific types to avoid rootDir issues

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface AuthResponse {
  user: {
    id: string
    email: string
    name: string
    createdAt: string
    updatedAt: string
  }
  token: string
}

export interface TripFormData {
  destination: string
  duration: number
  budget: number
  startingLocation: string
  interests: string[]
  travelStyle: 'budget' | 'standard' | 'luxury'
  pace: 'relaxed' | 'balanced' | 'packed'
}

export interface Activity {
  id: string
  name: string
  type: 'attraction' | 'restaurant' | 'transport' | 'accommodation' | 'shopping' | 'entertainment' | 'nature' | 'culture'
  description: string
  duration: number
  estimatedCost: number
  location: {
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
  timeSlot: string
  rating?: number
  tips?: string[]
  alternatives?: Activity[]
}

export interface DayPlan {
  day: number
  date: string
  activities: Activity[]
  totalEstimatedCost: number
  totalTravelTime: number
  summary: string
}

export interface Trip {
  id: string
  userId: string
  formData: TripFormData
  itinerary: DayPlan[]
  budgetBreakdown: {
    totalBudget: number
    estimatedTotal: number
    categories: any
    buffer: number
    isOverBudget: boolean
  }
  createdAt: string
  updatedAt: string
  status: 'draft' | 'generated' | 'saved'
}
