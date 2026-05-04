import { useState, useEffect } from 'react'
import { Trip } from '@/types'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import { 
  Calendar, 
  MapPin, 
  DollarSign, 
  Download,
  Share2,
  Trash2,
  Plus,
  Search,
  Filter
} from 'lucide-react'
import { Link } from 'react-router-dom'

const SavedTrips = () => {
  const [trips, setTrips] = useState<Trip[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        // Mock API call - replace with actual API call
        const response = await fetch('/api/trips')
        if (response.ok) {
          const result = await response.json()
          setTrips(result.data || [])
        }
      } catch (error) {
        console.error('Error fetching trips:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchTrips()
  }, [])

  const deleteTrip = async (tripId: string) => {
    try {
      const response = await fetch(`/api/trips/${tripId}`, {
        method: 'DELETE'
      })
      
      if (response.ok) {
        setTrips(trips.filter(trip => trip.id !== tripId))
      }
    } catch (error) {
      console.error('Error deleting trip:', error)
    }
  }

  const filteredTrips = trips.filter(trip => {
    const matchesSearch = trip.formData.destination.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filter === 'all' || trip.formData.travelStyle === filter
    return matchesSearch && matchesFilter
  })

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <LoadingSpinner size="lg" message="Loading your saved trips..." />
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Saved Trips
          </h1>
          <p className="text-xl text-gray-600">
            Manage and view all your planned adventures
          </p>
        </div>
        
        <Link
          to="/planner"
          className="btn btn-primary px-6 py-3 inline-flex items-center space-x-2 mt-4 md:mt-0"
        >
          <Plus className="h-5 w-5" />
          <span>Plan New Trip</span>
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search destinations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10 w-full"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="input"
            >
              <option value="all">All Styles</option>
              <option value="budget">Budget</option>
              <option value="standard">Standard</option>
              <option value="luxury">Luxury</option>
            </select>
          </div>
        </div>
      </div>

      {/* Trips Grid */}
      {filteredTrips.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MapPin className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {trips.length === 0 ? 'No saved trips yet' : 'No trips found'}
          </h3>
          <p className="text-gray-600 mb-6">
            {trips.length === 0 
              ? 'Start planning your first adventure to see it here.'
              : 'Try adjusting your search or filters.'
            }
          </p>
          {trips.length === 0 && (
            <Link
              to="/planner"
              className="btn btn-primary px-6 py-3 inline-flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>Plan Your First Trip</span>
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTrips.map((trip) => (
            <div key={trip.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
              {/* Header Image */}
              <div className="h-48 bg-gradient-to-br from-primary-500 to-primary-600 relative">
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <MapPin className="h-12 w-12 text-white" />
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-gray-900">
                    {trip.formData.travelStyle}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {trip.formData.destination}
                </h3>
                
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4" />
                    <span>{trip.formData.duration} days</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-4 w-4" />
                    <span>${trip.formData.budget}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4" />
                    <span>{trip.formData.interests.length} interests</span>
                  </div>
                </div>

                <div className="text-xs text-gray-500 mb-4">
                  Created {new Date(trip.createdAt).toLocaleDateString()}
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <Link
                    to={`/results/${trip.id}`}
                    className="btn btn-primary flex-1 px-3 py-2 text-sm"
                  >
                    View
                  </Link>
                  <button className="btn btn-outline p-2">
                    <Download className="h-4 w-4" />
                  </button>
                  <button className="btn btn-outline p-2">
                    <Share2 className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => deleteTrip(trip.id)}
                    className="btn btn-outline p-2 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default SavedTrips
