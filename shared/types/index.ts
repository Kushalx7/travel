// Shared types between frontend and backend

export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginationParams {
  page: number
  limit: number
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
}

export interface PaginationResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

// Trip-related types
export interface TripFormData {
  destination: string
  duration: number
  budget: number
  startingLocation: string
  interests: string[]
  travelStyle: 'budget' | 'standard' | 'luxury'
  pace: 'relaxed' | 'balanced' | 'packed'
}

export interface Location {
  name: string
  address: string
  coordinates: {
    lat: number
    lng: number
  }
}

export interface Activity {
  id: string
  name: string
  type: string
  description: string
  duration: number
  estimatedCost: number
  location: Location
  timeSlot: string
  rating?: number
}

export interface DayPlan {
  day: number
  date: string
  activities: Activity[]
  totalEstimatedCost: number
  totalTravelTime: number
  summary: string
}

export interface BudgetCategory {
  allocated: number
  estimated: number
  percentage: number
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

export interface Trip {
  id: string
  userId: string
  formData: TripFormData
  itinerary: DayPlan[]
  budgetBreakdown: BudgetBreakdown
  createdAt: string
  updatedAt: string
  status: 'draft' | 'generated' | 'saved'
}

// User types
export interface User {
  id: string
  email: string
  name: string
  createdAt: string
  updatedAt: string
}

export interface CreateUserRequest {
  email: string
  password: string
  name: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface AuthResponse {
  user: User
  token: string
}

// Validation types
export interface ValidationError {
  field: string
  message: string
}

export interface ApiError {
  message: string
  errors?: ValidationError[]
  statusCode?: number
}
