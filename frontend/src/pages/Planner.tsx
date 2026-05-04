import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { INTERESTS, TRAVEL_STYLES, PACE_OPTIONS, TripFormData } from '@/types'
import { 
  MapPin, 
  Calendar, 
  DollarSign, 
  Clock,
  Heart,
  Palette,
  Sparkles,
  ArrowRight,
  Loader2
} from 'lucide-react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const tripSchema = z.object({
  destination: z.string().min(2, 'Destination must be at least 2 characters'),
  duration: z.number().min(1, 'Duration must be at least 1 day').max(30, 'Duration cannot exceed 30 days'),
  budget: z.number().min(50, 'Budget must be at least $50'),
  startingLocation: z.string().min(2, 'Starting location must be at least 2 characters'),
  interests: z.array(z.string()).min(1, 'Please select at least one interest'),
  travelStyle: z.enum(['budget', 'standard', 'luxury']),
  pace: z.enum(['relaxed', 'balanced', 'packed'])
})

const Planner = () => {
  const navigate = useNavigate()
  const [isGenerating, setIsGenerating] = useState(false)
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm<TripFormData>({
    resolver: zodResolver(tripSchema),
    defaultValues: {
      destination: '',
      duration: 5,
      budget: 1000,
      startingLocation: '',
      interests: [],
      travelStyle: 'standard',
      pace: 'balanced'
    }
  })

  const handleInterestToggle = (interestId: string) => {
    const newInterests = selectedInterests.includes(interestId)
      ? selectedInterests.filter(id => id !== interestId)
      : [...selectedInterests, interestId]
    
    setSelectedInterests(newInterests)
    setValue('interests', newInterests)
  }

  const onSubmit = async (data: TripFormData) => {
    setIsGenerating(true)
    
    try {
      // Mock API call - replace with actual API call
      const response = await fetch('/api/trips/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error('Failed to generate trip')
      }

      const result = await response.json()
      
      if (result.success) {
        toast.success('Trip generated successfully!')
        navigate(`/results/${result.data.id}`)
      } else {
        throw new Error(result.error || 'Failed to generate trip')
      }
    } catch (error) {
      console.error('Error generating trip:', error)
      toast.error('Failed to generate trip. Please try again.')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Plan Your Perfect Trip
        </h1>
        <p className="text-xl text-gray-600">
          Tell us about your travel preferences and we'll create a personalized itinerary just for you.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Basic Information */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <MapPin className="h-6 w-6 text-primary-600 mr-2" />
            Basic Information
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Destination *
              </label>
              <input
                type="text"
                {...register('destination')}
                placeholder="e.g., Paris, France"
                className="input w-full"
              />
              {errors.destination && (
                <p className="text-red-500 text-sm mt-1">{errors.destination.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Starting Location *
              </label>
              <input
                type="text"
                {...register('startingLocation')}
                placeholder="e.g., Eiffel Tower, Paris"
                className="input w-full"
              />
              {errors.startingLocation && (
                <p className="text-red-500 text-sm mt-1">{errors.startingLocation.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="inline h-4 w-4 mr-1" />
                Trip Duration *
              </label>
              <input
                type="number"
                {...register('duration', { valueAsNumber: true })}
                min="1"
                max="30"
                className="input w-full"
              />
              {errors.duration && (
                <p className="text-red-500 text-sm mt-1">{errors.duration.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <DollarSign className="inline h-4 w-4 mr-1" />
                Total Budget ($) *
              </label>
              <input
                type="number"
                {...register('budget', { valueAsNumber: true })}
                min="50"
                step="50"
                className="input w-full"
              />
              {errors.budget && (
                <p className="text-red-500 text-sm mt-1">{errors.budget.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Interests */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
            <Heart className="h-6 w-6 text-primary-600 mr-2" />
            Your Interests *
          </h2>

          <p className="text-gray-600 mb-4">
            Select at least one interest to personalize your itinerary
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {INTERESTS.map((interest) => (
              <button
                key={interest.id}
                type="button"
                onClick={() => handleInterestToggle(interest.id)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedInterests.includes(interest.id)
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-200 hover:border-gray-300 text-gray-700'
                }`}
              >
                <div className="text-2xl mb-2">{interest.icon}</div>
                <div className="text-sm font-medium">{interest.name}</div>
              </button>
            ))}
          </div>

          {errors.interests && (
            <p className="text-red-500 text-sm mt-2">{errors.interests.message}</p>
          )}
        </div>

        {/* Travel Style & Pace */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Travel Style */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
              <Palette className="h-6 w-6 text-primary-600 mr-2" />
              Travel Style *
            </h2>

            <div className="space-y-3">
              {TRAVEL_STYLES.map((style) => (
                <label key={style.value} className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    {...register('travelStyle')}
                    value={style.value}
                    className="mt-1"
                  />
                  <div>
                    <div className="font-medium text-gray-900">{style.label}</div>
                    <div className="text-sm text-gray-600">{style.description}</div>
                  </div>
                </label>
              ))}
            </div>

            {errors.travelStyle && (
              <p className="text-red-500 text-sm mt-2">{errors.travelStyle.message}</p>
            )}
          </div>

          {/* Travel Pace */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
              <Clock className="h-6 w-6 text-primary-600 mr-2" />
              Travel Pace *
            </h2>

            <div className="space-y-3">
              {PACE_OPTIONS.map((pace) => (
                <label key={pace.value} className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    {...register('pace')}
                    value={pace.value}
                    className="mt-1"
                  />
                  <div>
                    <div className="font-medium text-gray-900">{pace.label}</div>
                    <div className="text-sm text-gray-600">{pace.description}</div>
                  </div>
                </label>
              ))}
            </div>

            {errors.pace && (
              <p className="text-red-500 text-sm mt-2">{errors.pace.message}</p>
            )}
          </div>
        </div>

        {/* Submit Button */}
        <div className="text-center">
          <button
            type="submit"
            disabled={isGenerating}
            className="btn btn-primary px-8 py-4 text-lg font-semibold inline-flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Generating Your Itinerary...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5" />
                <span>Generate My Itinerary</span>
                <ArrowRight className="h-5 w-5" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  )
}

export default Planner
