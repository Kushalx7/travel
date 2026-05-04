import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Trip } from '@/types'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import { 
  MapPin, 
  Calendar, 
  DollarSign, 
  Clock,
  Download,
  Share2,
  Heart,
  Star,
  Navigation,
  Utensils,
  Camera,
  ShoppingBag
} from 'lucide-react'

const Results = () => {
  const { tripId } = useParams<{ tripId: string }>()
  const [trip, setTrip] = useState<Trip | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeDay, setActiveDay] = useState(1)

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        // Mock API call - replace with actual API call
        const response = await fetch(`/api/trips/${tripId}`)
        if (response.ok) {
          const result = await response.json()
          setTrip(result.data)
        }
      } catch (error) {
        console.error('Error fetching trip:', error)
      } finally {
        setLoading(false)
      }
    }

    if (tripId) {
      fetchTrip()
    }
  }, [tripId])

  const getActivityIcon = (type: string) => {
    const icons = {
      attraction: Camera,
      restaurant: Utensils,
      shopping: ShoppingBag,
      transport: Navigation,
      default: MapPin
    }
    const Icon = icons[type as keyof typeof icons] || icons.default
    return <Icon className="h-4 w-4" />
  }

  const exportToPDF = () => {
    // TODO: Implement PDF export functionality
    console.log('Exporting to PDF...')
  }

  const shareTrip = () => {
    // TODO: Implement share functionality
    console.log('Sharing trip...')
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <LoadingSpinner size="lg" message="Loading your itinerary..." />
      </div>
    )
  }

  if (!trip) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Trip Not Found</h2>
        <p className="text-gray-600">The trip you're looking for doesn't exist or has been deleted.</p>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {trip.formData.destination} Trip
            </h1>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>{trip.formData.duration} days</span>
              </div>
              <div className="flex items-center space-x-1">
                <DollarSign className="h-4 w-4" />
                <span>${trip.formData.budget} budget</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="h-4 w-4" />
                <span>{trip.formData.travelStyle} style</span>
              </div>
            </div>
          </div>
          
          <div className="flex space-x-2 mt-4 md:mt-0">
            <button
              onClick={exportToPDF}
              className="btn btn-outline px-4 py-2 inline-flex items-center space-x-2"
            >
              <Download className="h-4 w-4" />
              <span>Export PDF</span>
            </button>
            <button
              onClick={shareTrip}
              className="btn btn-outline px-4 py-2 inline-flex items-center space-x-2"
            >
              <Share2 className="h-4 w-4" />
              <span>Share</span>
            </button>
            <button className="btn btn-outline px-4 py-2">
              <Heart className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Budget Overview */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-6 text-white mb-8">
          <h2 className="text-xl font-semibold mb-4">Budget Overview</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-2xl font-bold">${trip.budgetBreakdown.estimatedTotal}</div>
              <div className="text-primary-200 text-sm">Estimated Cost</div>
            </div>
            <div>
              <div className="text-2xl font-bold">${trip.budgetBreakdown.buffer}</div>
              <div className="text-primary-200 text-sm">Buffer</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{trip.budgetBreakdown.isOverBudget ? 'Over' : 'Under'}</div>
              <div className="text-primary-200 text-sm">Budget Status</div>
            </div>
            <div>
              <div className="text-2xl font-bold">{trip.itinerary.length}</div>
              <div className="text-primary-200 text-sm">Days Planned</div>
            </div>
          </div>
        </div>
      </div>

      {/* Day Navigation */}
      <div className="mb-8">
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {trip.itinerary.map((day) => (
            <button
              key={day.day}
              onClick={() => setActiveDay(day.day)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                activeDay === day.day
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
              }`}
            >
              Day {day.day}
            </button>
          ))}
        </div>
      </div>

      {/* Day Details */}
      {trip.itinerary
        .filter((day) => day.day === activeDay)
        .map((day) => (
          <div key={day.day} className="space-y-8">
            {/* Day Summary */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Day {day.day} - {day.date}
              </h3>
              <p className="text-gray-600 mb-4">{day.summary}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-primary-600" />
                  <span className="text-gray-700">
                    {Math.floor(day.totalTravelTime / 60)}h {day.totalTravelTime % 60}min travel time
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <DollarSign className="h-4 w-4 text-primary-600" />
                  <span className="text-gray-700">
                    ${day.totalEstimatedCost} estimated cost
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-primary-600" />
                  <span className="text-gray-700">
                    {day.activities.length} activities
                  </span>
                </div>
              </div>
            </div>

            {/* Activities */}
            <div className="space-y-4">
              {day.activities.map((activity, index) => (
                <div key={activity.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
                          {getActivityIcon(activity.type)}
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900">
                            {activity.name}
                          </h4>
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <span className="flex items-center space-x-1">
                              <Clock className="h-3 w-3" />
                              <span>{activity.timeSlot}</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <Clock className="h-3 w-3" />
                              <span>{activity.duration} min</span>
                            </span>
                            <span className="flex items-center space-x-1">
                              <DollarSign className="h-3 w-3" />
                              <span>${activity.estimatedCost}</span>
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <p className="text-gray-600 mb-3">{activity.description}</p>
                      
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-3 w-3 text-gray-400" />
                          <span className="text-gray-600">{activity.location.name}</span>
                        </div>
                        {activity.rating && (
                          <div className="flex items-center space-x-1">
                            <Star className="h-3 w-3 text-yellow-400 fill-current" />
                            <span className="text-gray-600">{activity.rating}</span>
                          </div>
                        )}
                      </div>

                      {activity.tips && activity.tips.length > 0 && (
                        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                          <div className="text-sm font-medium text-blue-900 mb-1">Tips:</div>
                          <ul className="text-sm text-blue-700 space-y-1">
                            {activity.tips.map((tip, tipIndex) => (
                              <li key={tipIndex}>• {tip}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
    </div>
  )
}

export default Results
