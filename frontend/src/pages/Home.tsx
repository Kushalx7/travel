import { Link } from 'react-router-dom'
import { 
  MapPin, 
  Calendar, 
  DollarSign, 
  Compass, 
  Brain, 
  Download,
  ArrowRight,
  Star,
  Users,
  Clock
} from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Planning',
      description: 'Smart itinerary generation based on your preferences and interests'
    },
    {
      icon: Compass,
      title: 'Route Optimization',
      description: 'Minimize travel time with intelligent route planning between attractions'
    },
    {
      icon: DollarSign,
      title: 'Budget Intelligence',
      description: 'Real-time cost tracking and budget recommendations to save money'
    },
    {
      icon: Download,
      title: 'Export & Share',
      description: 'Download your itinerary as PDF or share with travel companions'
    }
  ]

  const stats = [
    { icon: Users, label: 'Happy Travelers', value: '10,000+' },
    { icon: MapPin, label: 'Destinations', value: '500+' },
    { icon: Calendar, label: 'Trips Planned', value: '50,000+' },
    { icon: Clock, label: 'Hours Saved', value: '100,000+' }
  ]

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-in">
              Plan Your Perfect Trip with AI
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
              Create intelligent travel itineraries with optimized routes, smart budget management, and personalized recommendations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/planner"
                className="btn bg-white text-primary-600 hover:bg-primary-50 px-8 py-3 text-lg font-semibold inline-flex items-center justify-center space-x-2"
              >
                <span>Start Planning</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/about"
                className="btn border-2 border-white text-white hover:bg-white hover:text-primary-600 px-8 py-3 text-lg font-semibold"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Smart Features for Better Travel
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Our AI-powered tools help you create the perfect itinerary while saving time and money.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow animate-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Plan your perfect trip in three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: 1,
                title: 'Enter Your Preferences',
                description: 'Tell us about your destination, budget, interests, and travel style'
              },
              {
                step: 2,
                title: 'AI Generates Itinerary',
                description: 'Our AI creates a personalized day-by-day plan with optimized routes'
              },
              {
                step: 3,
                title: 'Review & Customize',
                description: 'Review your itinerary, make adjustments, and export or share it'
              }
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-2">
                    <Icon className="h-8 w-8 text-primary-200" />
                  </div>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-primary-200">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Travelers Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join thousands of happy travelers who have planned their trips with us
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Johnson',
                location: 'New York, USA',
                text: 'The AI itinerary for my Paris trip was perfect! It saved me hours of research and the route optimization was a game-changer.',
                rating: 5
              },
              {
                name: 'Michael Chen',
                location: 'San Francisco, USA',
                text: 'Budget intelligence helped me save 30% on my Japan trip. The recommendations were spot-on and authentic.',
                rating: 5
              },
              {
                name: 'Emma Wilson',
                location: 'London, UK',
                text: 'I love how personalized the itineraries are. The app understood my interests perfectly and suggested amazing places.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.location}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Plan Your Next Adventure?
          </h2>
          <p className="text-xl mb-8 text-accent-100">
            Join thousands of travelers who have discovered the smarter way to plan trips.
          </p>
          <Link
            to="/planner"
            className="btn bg-white text-accent-600 hover:bg-accent-50 px-8 py-3 text-lg font-semibold inline-flex items-center justify-center space-x-2"
          >
            <span>Start Planning Now</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
