import mongoose, { Schema } from 'mongoose'

export interface IActivity {
  id: string
  name: string
  type:
    | 'attraction'
    | 'restaurant'
    | 'transport'
    | 'accommodation'
    | 'shopping'
    | 'entertainment'
    | 'nature'
    | 'culture'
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
  alternatives?: IActivity[]
}

export interface IDayPlan {
  day: number
  date: string
  activities: IActivity[]
  totalEstimatedCost: number
  totalTravelTime: number
  summary: string
}

export interface IBudgetCategory {
  allocated: number
  estimated: number
  percentage: number
}

export interface IBudgetBreakdown {
  totalBudget: number
  estimatedTotal: number
  categories: {
    accommodation: IBudgetCategory
    food: IBudgetCategory
    transport: IBudgetCategory
    attractions: IBudgetCategory
    shopping: IBudgetCategory
    miscellaneous: IBudgetCategory
  }
  buffer: number
  isOverBudget: boolean
  recommendations?: string[]
}

export interface ITrip {
  userId: string
  formData: {
    destination: string
    duration: number
    budget: number
    startingLocation: string
    interests: string[]
    travelStyle: 'budget' | 'standard' | 'luxury'
    pace: 'relaxed' | 'balanced' | 'packed'
  }
  itinerary: IDayPlan[]
  budgetBreakdown: IBudgetBreakdown
  routeOptimization?: {
    summary: {
      totalDistance: number
      totalTravelTime: number
      optimizationScore: number
    }
    dailyRoutes: unknown[]
    recommendations: string[]
  }
  status: 'draft' | 'generated' | 'saved'
  createdAt?: Date
  updatedAt?: Date
}

const activitySchema = new Schema<IActivity>(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    type: {
      type: String,
      enum: [
        'attraction',
        'restaurant',
        'transport',
        'accommodation',
        'shopping',
        'entertainment',
        'nature',
        'culture'
      ],
      required: true
    },
    description: { type: String, required: true },
    duration: { type: Number, required: true },
    estimatedCost: { type: Number, required: true },
    location: {
      name: { type: String, required: true },
      address: { type: String, required: true },
      coordinates: {
        lat: { type: Number, required: true },
        lng: { type: Number, required: true }
      },
      openingHours: String,
      website: String,
      phone: String
    },
    timeSlot: { type: String, required: true },
    rating: Number,
    tips: [String],
    alternatives: [{ type: Schema.Types.Mixed }]
  },
  { _id: false }
)

const budgetCategorySchema = new Schema<IBudgetCategory>(
  {
    allocated: { type: Number, required: true },
    estimated: { type: Number, required: true },
    percentage: { type: Number, required: true }
  },
  { _id: false }
)

const budgetBreakdownSchema = new Schema<IBudgetBreakdown>(
  {
    totalBudget: { type: Number, required: true },
    estimatedTotal: { type: Number, required: true },
    categories: {
      accommodation: budgetCategorySchema,
      food: budgetCategorySchema,
      transport: budgetCategorySchema,
      attractions: budgetCategorySchema,
      shopping: budgetCategorySchema,
      miscellaneous: budgetCategorySchema
    },
    buffer: { type: Number, required: true },
    isOverBudget: { type: Boolean, required: true },
    recommendations: [String]
  },
  { _id: false }
)

const dayPlanSchema = new Schema<IDayPlan>(
  {
    day: { type: Number, required: true },
    date: { type: String, required: true },
    activities: [activitySchema],
    totalEstimatedCost: { type: Number, required: true },
    totalTravelTime: { type: Number, required: true },
    summary: { type: String, required: true }
  },
  { _id: false }
)

const tripSchema = new Schema<ITrip>(
  {
    userId: {
      type: String,
      required: true,
      default: 'demo_user'
    },
    formData: {
      destination: {
        type: String,
        required: [true, 'Destination is required'],
        trim: true
      },
      duration: {
        type: Number,
        required: [true, 'Duration is required'],
        min: [1, 'Duration must be at least 1 day']
      },
      budget: {
        type: Number,
        required: [true, 'Budget is required'],
        min: [0, 'Budget must be positive']
      },
      startingLocation: {
        type: String,
        required: [true, 'Starting location is required'],
        trim: true
      },
      interests: [
        {
          type: String,
          enum: [
            'nature',
            'food',
            'culture',
            'nightlife',
            'adventure',
            'shopping',
            'history',
            'wellness'
          ]
        }
      ],
      travelStyle: {
        type: String,
        enum: ['budget', 'standard', 'luxury'],
        required: [true, 'Travel style is required']
      },
      pace: {
        type: String,
        enum: ['relaxed', 'balanced', 'packed'],
        required: [true, 'Pace is required']
      }
    },
    itinerary: [dayPlanSchema],
    budgetBreakdown: budgetBreakdownSchema,
    routeOptimization: {
      summary: {
        totalDistance: Number,
        totalTravelTime: Number,
        optimizationScore: Number
      },
      dailyRoutes: [Schema.Types.Mixed],
      recommendations: [String]
    },
    status: {
      type: String,
      enum: ['draft', 'generated', 'saved'],
      default: 'generated'
    }
  },
  {
    timestamps: true
  }
)

tripSchema.index({ userId: 1 })
tripSchema.index({ 'formData.destination': 1 })
tripSchema.index({ createdAt: -1 })
tripSchema.index({ status: 1 })
tripSchema.index({
  'formData.destination': 'text',
  'formData.interests': 'text'
})

export default mongoose.model<ITrip>('Trip', tripSchema)