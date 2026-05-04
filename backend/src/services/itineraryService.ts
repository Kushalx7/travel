import { TripFormData, Activity, DayPlan } from '../types'

// Sample attractions database for different destinations
const attractionsDatabase: Record<string, any[]> = {
  'paris': [
    {
      name: 'Eiffel Tower',
      type: 'attraction',
      description: 'Iconic iron lattice tower and symbol of Paris',
      duration: 120,
      estimatedCost: 25,
      coordinates: { lat: 48.8584, lng: 2.2945 },
      rating: 4.6,
      tips: ['Book tickets in advance to skip lines', 'Best views at sunset']
    },
    {
      name: 'Louvre Museum',
      type: 'attraction',
      description: 'World\'s largest art museum and historic monument',
      duration: 180,
      estimatedCost: 17,
      coordinates: { lat: 48.8606, lng: 2.3376 },
      rating: 4.7,
      tips: ['Free on first Sunday of each month', 'Use museum map to plan route']
    },
    {
      name: 'Notre-Dame Cathedral',
      type: 'attraction',
      description: 'Medieval Catholic cathedral on the Île de la Cité',
      duration: 60,
      estimatedCost: 0,
      coordinates: { lat: 48.8530, lng: 2.3499 },
      rating: 4.5,
      tips: ['Currently under renovation - check access', 'Free entry']
    },
    {
      name: 'Arc de Triomphe',
      type: 'attraction',
      description: 'Iconic triumphal arch honoring those who fought for France',
      duration: 60,
      estimatedCost: 13,
      coordinates: { lat: 48.8738, lng: 2.2950 },
      rating: 4.4,
      tips: ['Climb to top for great city views', 'Avoid peak hours']
    },
    {
      name: 'Sacré-Cœur Basilica',
      type: 'attraction',
      description: 'Roman Catholic church and basilica at Montmartre',
      duration: 90,
      estimatedCost: 0,
      coordinates: { lat: 48.8867, lng: 2.3431 },
      rating: 4.6,
      tips: ['Free entry', 'Beautiful views from the steps']
    },
    {
      name: 'Musée d\'Orsay',
      type: 'attraction',
      description: 'Museum housed in former railway station, Impressionist art',
      duration: 120,
      estimatedCost: 16,
      coordinates: { lat: 48.8561, lng: 2.3269 },
      rating: 4.6,
      tips: ['Great for Impressionist art lovers', 'Less crowded than Louvre']
    },
    {
      name: 'Le Marais District',
      type: 'attraction',
      description: 'Historic district with medieval streets and trendy boutiques',
      duration: 180,
      estimatedCost: 0,
      coordinates: { lat: 48.8566, lng: 2.3624 },
      rating: 4.5,
      tips: ['Great for shopping and cafés', 'Beautiful architecture']
    },
    {
      name: 'Sainte-Chapelle',
      type: 'attraction',
      description: 'Gothic chapel with stunning stained glass windows',
      duration: 45,
      estimatedCost: 11,
      coordinates: { lat: 48.8554, lng: 2.3489 },
      rating: 4.7,
      tips: ['Best on sunny day for stained glass', 'Combine with Conciergerie visit']
    }
  ],
  'london': [
    {
      name: 'Tower of London',
      type: 'attraction',
      description: 'Historic castle on the River Thames',
      duration: 180,
      estimatedCost: 29,
      coordinates: { lat: 51.5081, lng: -0.0759 },
      rating: 4.6,
      tips: ['See Crown Jewels early', 'Allow 3+ hours for full visit']
    },
    {
      name: 'British Museum',
      type: 'attraction',
      description: 'World history and culture museum',
      duration: 150,
      estimatedCost: 0,
      coordinates: { lat: 51.5194, lng: -0.1270 },
      rating: 4.7,
      tips: ['Free entry', 'Focus on Egyptian and Greek sections']
    },
    {
      name: 'Buckingham Palace',
      type: 'attraction',
      description: 'Official residence of the British monarch',
      duration: 90,
      estimatedCost: 30,
      coordinates: { lat: 51.5014, lng: -0.1419 },
      rating: 4.4,
      tips: ['Changing of Guard at 11:00', 'Book palace tour in advance']
    },
    {
      name: 'London Eye',
      type: 'attraction',
      description: 'Giant observation wheel on South Bank',
      duration: 60,
      estimatedCost: 27,
      coordinates: { lat: 51.5033, lng: -0.1195 },
      rating: 4.3,
      tips: ['Book fast-track tickets', 'Best views on clear day']
    },
    {
      name: 'Westminster Abbey',
      type: 'attraction',
      description: 'Gothic abbey church and traditional place of coronation',
      duration: 90,
      estimatedCost: 27,
      coordinates: { lat: 51.4994, lng: -0.1273 },
      rating: 4.5,
      tips: ['Audio guide recommended', 'Check for special events']
    }
  ],
  'new york': [
    {
      name: 'Statue of Liberty & Ellis Island',
      type: 'attraction',
      description: 'Iconic symbol of freedom and immigration',
      duration: 240,
      estimatedCost: 24,
      coordinates: { lat: 40.6892, lng: -74.0445 },
      rating: 4.5,
      tips: ['Book ferry tickets online', 'Allow full day for both islands']
    },
    {
      name: 'Empire State Building',
      type: 'attraction',
      description: 'Art Deco skyscraper with observation decks',
      duration: 90,
      estimatedCost: 44,
      coordinates: { lat: 40.7484, lng: -73.9857 },
      rating: 4.4,
      tips: ['Sunset tickets popular', 'Skip lines with online booking']
    },
    {
      name: 'Central Park',
      type: 'attraction',
      description: 'Large public park in Manhattan',
      duration: 180,
      estimatedCost: 0,
      coordinates: { lat: 40.7829, lng: -73.9654 },
      rating: 4.7,
      tips: ['Rent bikes for full tour', 'Visit Strawberry Fields']
    },
    {
      name: 'Metropolitan Museum of Art',
      type: 'attraction',
      description: 'One of world\'s largest art museums',
      duration: 180,
      estimatedCost: 30,
      coordinates: { lat: 40.7794, lng: -73.9632 },
      rating: 4.7,
      tips: ['Pay-what-you-wish for residents', 'Focus on Egyptian wing']
    },
    {
      name: 'Times Square',
      type: 'attraction',
      description: 'Major commercial intersection and tourist destination',
      duration: 60,
      estimatedCost: 0,
      coordinates: { lat: 40.7580, lng: -73.9855 },
      rating: 4.1,
      tips: ['Best at night for lights', 'Avoid peak tourist hours']
    }
  ],
  'rome': [
    {
      name: 'Colosseum',
      type: 'attraction',
      description: 'Ancient amphitheatre and icon of Imperial Rome',
      duration: 120,
      estimatedCost: 16,
      coordinates: { lat: 41.8902, lng: 12.4922 },
      rating: 4.6,
      tips: ['Book combo ticket with Roman Forum', 'Guided tours recommended']
    },
    {
      name: 'Vatican City & St. Peter\'s Basilica',
      type: 'attraction',
      description: 'Smallest country in the world with stunning basilica',
      duration: 180,
      estimatedCost: 0,
      coordinates: { lat: 41.9029, lng: 12.4534 },
      rating: 4.7,
      tips: ['Dress code required', 'Book Vatican Museums in advance']
    },
    {
      name: 'Trevi Fountain',
      type: 'attraction',
      description: 'Iconic Baroque fountain and popular wishing spot',
      duration: 30,
      estimatedCost: 0,
      coordinates: { lat: 41.9009, lng: 12.4833 },
      rating: 4.5,
      tips: ['Go early morning to avoid crowds', 'Toss coin for return to Rome']
    },
    {
      name: 'Roman Forum',
      type: 'attraction',
      description: 'Ancient Roman marketplace and archaeological site',
      duration: 90,
      estimatedCost: 12,
      coordinates: { lat: 41.8925, lng: 12.4853 },
      rating: 4.4,
      tips: ['Combine with Colosseum ticket', 'Audio guide recommended']
    },
    {
      name: 'Pantheon',
      type: 'attraction',
      description: 'Ancient Roman temple with impressive dome',
      duration: 45,
      estimatedCost: 0,
      coordinates: { lat: 41.8986, lng: 12.4769 },
      rating: 4.6,
      tips: ['Free entry', 'Amazing architecture']
    }
  ],
  'barcelona': [
    {
      name: 'Sagrada Familia',
      type: 'attraction',
      description: 'Gaudí\'s unfinished masterpiece basilica',
      duration: 120,
      estimatedCost: 26,
      coordinates: { lat: 41.4036, lng: 2.1744 },
      rating: 4.7,
      tips: ['Book tickets online', 'Best light in morning']
    },
    {
      name: 'Park Güell',
      type: 'attraction',
      description: 'Gaudí\'s whimsical public park with mosaic designs',
      duration: 90,
      estimatedCost: 10,
      coordinates: { lat: 41.4145, lng: 2.1527 },
      rating: 4.5,
      tips: ['Limited tickets - book in advance', 'Great city views']
    },
    {
      name: 'Las Ramblas',
      type: 'attraction',
      description: 'Famous tree-lined pedestrian street',
      duration: 120,
      estimatedCost: 0,
      coordinates: { lat: 41.3809, lng: 2.1732 },
      rating: 4.2,
      tips: ['Watch for pickpockets', 'Explore side streets for authentic experiences']
    },
    {
      name: 'Gothic Quarter',
      type: 'attraction',
      description: 'Medieval neighborhood with narrow streets',
      duration: 150,
      estimatedCost: 0,
      coordinates: { lat: 41.3825, lng: 2.1769 },
      rating: 4.4,
      tips: ['Get lost in the streets', 'Great for photography']
    },
    {
      name: 'Casa Batlló',
      type: 'attraction',
      description: 'Gaudí\'s modernist architectural masterpiece',
      duration: 60,
      estimatedCost: 25,
      coordinates: { lat: 41.3914, lng: 2.1649 },
      rating: 4.6,
      tips: ['Book skip-the-line tickets', 'Audio guide included']
    }
  ],
  'tokyo': [
    {
      name: 'Senso-ji Temple',
      type: 'attraction',
      description: 'Ancient Buddhist temple in Asakusa district',
      duration: 90,
      estimatedCost: 0,
      coordinates: { lat: 35.7148, lng: 139.7967 },
      rating: 4.3,
      tips: ['Visit early morning', 'Explore Nakamise shopping street']
    },
    {
      name: 'Tokyo Skytree',
      type: 'attraction',
      description: 'Tallest structure in Japan with observation decks',
      duration: 120,
      estimatedCost: 31,
      coordinates: { lat: 35.7101, lng: 139.8107 },
      rating: 4.4,
      tips: ['Book tickets online for better prices', 'Go at sunset for best views']
    },
    {
      name: 'Shibuya Crossing',
      type: 'attraction',
      description: 'World\'s busiest pedestrian crossing',
      duration: 45,
      estimatedCost: 0,
      coordinates: { lat: 35.6598, lng: 139.7006 },
      rating: 4.1,
      tips: ['Best viewed from Starbucks overlook', 'Experience at rush hour']
    },
    {
      name: 'Meiji Shrine',
      type: 'attraction',
      description: 'Shinto shrine dedicated to Emperor Meiji',
      duration: 60,
      estimatedCost: 0,
      coordinates: { lat: 35.6761, lng: 139.6993 },
      rating: 4.4,
      tips: ['Peaceful escape from city', 'Traditional architecture']
    },
    {
      name: 'Imperial Palace East Garden',
      type: 'attraction',
      description: 'Beautiful gardens with historical significance',
      duration: 90,
      estimatedCost: 0,
      coordinates: { lat: 35.6852, lng: 139.7528 },
      rating: 4.2,
      tips: ['Free entry to gardens', 'Cherry blossom spot in spring']
    }
  ]
}

// Sample restaurants database
const restaurantsDatabase: Record<string, any[]> = {
  'paris': [
    {
      name: 'Le Bouillon Chartier',
      type: 'restaurant',
      description: ' Historic Parisian brasserie with traditional French cuisine',
      duration: 90,
      estimatedCost: 25,
      coordinates: { lat: 48.8742, lng: 2.3473 },
      rating: 4.2,
      tips: ['No reservations needed', 'Classic French experience']
    },
    {
      name: 'L\'As du Fallafel',
      type: 'restaurant',
      description: 'Famous falafel in the Marais district',
      duration: 45,
      estimatedCost: 8,
      coordinates: { lat: 48.8566, lng: 2.3624 },
      rating: 4.4,
      tips: ['Expect long lines', 'Worth the wait']
    },
    {
      name: 'Breizh Café',
      type: 'restaurant',
      description: 'Modern crêperie in Marais',
      duration: 60,
      estimatedCost: 20,
      coordinates: { lat: 48.8566, lng: 2.3624 },
      rating: 4.3,
      tips: ['Try the complete menu', 'Great for brunch']
    }
  ],
  'london': [
    {
      name: 'Borough Market',
      type: 'restaurant',
      description: 'Historic market with diverse food stalls',
      duration: 120,
      estimatedCost: 15,
      coordinates: { lat: 51.5054, lng: -0.0912 },
      rating: 4.6,
      tips: ['Go hungry', 'Try multiple stalls']
    },
    {
      name: 'Dishoom',
      type: 'restaurant',
      description: 'Popular Indian restaurant',
      duration: 90,
      estimatedCost: 35,
      coordinates: { lat: 51.5138, lng: -0.1269 },
      rating: 4.4,
      tips: ['Long queues - go early', 'Breakfast available']
    }
  ],
  'new york': [
    {
      name: 'Katz\'s Delicatessen',
      type: 'restaurant',
      description: 'Iconic Jewish deli famous for pastrami',
      duration: 60,
      estimatedCost: 25,
      coordinates: { lat: 40.7223, lng: -73.9873 },
      rating: 4.3,
      tips: ['Cash only for small orders', 'Try the pastrami sandwich']
    },
    {
      name: 'Joe\'s Pizza',
      type: 'restaurant',
      description: 'Classic New York slice shop',
      duration: 30,
      estimatedCost: 3,
      coordinates: { lat: 40.7638, lng: -73.9821 },
      rating: 4.3,
      tips: ['Cash only', 'Quick service']
    }
  ],
  'rome': [
    {
      name: 'Trattoria da Enzo al 29',
      type: 'restaurant',
      description: 'Traditional Roman trattoria in Trastevere',
      duration: 90,
      estimatedCost: 25,
      coordinates: { lat: 41.8919, lng: 12.4684 },
      rating: 4.4,
      tips: ['Try carbonara and cacio e pepe', 'Reservations recommended']
    },
    {
      name: 'Gelateria del Teatro',
      type: 'restaurant',
      description: 'Artisanal gelato with unique flavors',
      duration: 30,
      estimatedCost: 5,
      coordinates: { lat: 41.9043, lng: 12.4769 },
      rating: 4.6,
      tips: ['Creative flavors', 'Near Piazza Navona']
    }
  ],
  'barcelona': [
    {
      name: 'El Quim de la Boqueria',
      type: 'restaurant',
      description: 'Famous seafood tapas bar in market',
      duration: 60,
      estimatedCost: 20,
      coordinates: { lat: 41.3825, lng: 2.1769 },
      rating: 4.5,
      tips: ['Fresh seafood', 'Early arrival recommended']
    },
    {
      name: 'La Cova Fumada',
      type: 'restaurant',
      description: 'Hidden gem for traditional tapas',
      duration: 75,
      estimatedCost: 18,
      coordinates: { lat: 41.3834, lng: 2.1752 },
      rating: 4.3,
      tips: ['No sign - look for red door', 'Cash only']
    }
  ],
  'tokyo': [
    {
      name: 'Sukiyabashi Jiro',
      type: 'restaurant',
      description: 'World-famous sushi restaurant',
      duration: 120,
      estimatedCost: 300,
      coordinates: { lat: 35.6712, lng: 139.7673 },
      rating: 4.8,
      tips: ['Reservation required months in advance', 'Omotenashi experience']
    },
    {
      name: 'Ichiran Ramen',
      type: 'restaurant',
      description: 'Famous ramen chain with solo booths',
      duration: 45,
      estimatedCost: 12,
      coordinates: { lat: 35.6598, lng: 139.7006 },
      rating: 4.2,
      tips: ['Customize your ramen', 'Unique dining experience']
    }
  ]
}

// Calculate distance between two coordinates (simplified)
function calculateDistance(coord1: any, coord2: any): number {
  const R = 6371 // Earth's radius in km
  const dLat = (coord2.lat - coord1.lat) * Math.PI / 180
  const dLon = (coord2.lng - coord1.lng) * Math.PI / 180
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(coord1.lat * Math.PI / 180) * Math.cos(coord2.lat * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  return R * c
}

// Group nearby attractions together
function groupNearbyAttractions(attractions: any[], maxDistance: number = 2): any[][] {
  const groups: any[][] = []
  const used = new Set<number>()
  
  for (let i = 0; i < attractions.length; i++) {
    if (used.has(i)) continue
    
    const group = [attractions[i]]
    used.add(i)
    
    for (let j = i + 1; j < attractions.length; j++) {
      if (used.has(j)) continue
      
      const distance = calculateDistance(
        attractions[i].coordinates, 
        attractions[j].coordinates
      )
      
      if (distance <= maxDistance) {
        group.push(attractions[j])
        used.add(j)
      }
    }
    
    groups.push(group)
  }
  
  return groups
}

// Generate daily itinerary based on pace and interests
function generateDayItinerary(
  attractions: any[], 
  restaurants: any[], 
  pace: string,
  dayNumber: number
): Activity[] {
  const activities: Activity[] = []
  let currentTime = 9 * 60 // Start at 9:00 AM (in minutes)
  
  // Determine how many activities based on pace
  const maxActivities = pace === 'relaxed' ? 2 : pace === 'balanced' ? 3 : 4
  const selectedAttractions = attractions.slice(0, maxActivities)
  
  selectedAttractions.forEach((attraction, index) => {
    const timeSlot = `${Math.floor(currentTime / 60)}:${(currentTime % 60).toString().padStart(2, '0')}`
    
    activities.push({
      id: `day${dayNumber}-activity${index}`,
      name: attraction.name,
      type: attraction.type,
      description: attraction.description,
      duration: attraction.duration,
      estimatedCost: attraction.estimatedCost,
      location: {
        name: attraction.name,
        address: `${attraction.name}, ${attraction.coordinates.lat.toFixed(4)}, ${attraction.coordinates.lng.toFixed(4)}`,
        coordinates: attraction.coordinates,
        openingHours: '9:00-18:00',
        website: `https://example.com/${attraction.name.toLowerCase().replace(/\s+/g, '-')}`,
        phone: '+33 1 23 45 67 89'
      },
      timeSlot,
      rating: attraction.rating,
      tips: attraction.tips || []
    })
    
    currentTime += attraction.duration + 30 // Add 30 min travel/break time
    
    // Add lunch for day activities
    if (index === 1 && restaurants.length > 0) {
      const restaurant = restaurants[0]
      const lunchTime = `${Math.floor(currentTime / 60)}:${(currentTime % 60).toString().padStart(2, '0')}`
      
      activities.push({
        id: `day${dayNumber}-lunch`,
        name: restaurant.name,
        type: 'restaurant',
        description: restaurant.description,
        duration: restaurant.duration,
        estimatedCost: restaurant.estimatedCost,
        location: {
          name: restaurant.name,
          address: `${restaurant.name}, ${restaurant.coordinates.lat.toFixed(4)}, ${restaurant.coordinates.lng.toFixed(4)}`,
          coordinates: restaurant.coordinates
        },
        timeSlot: lunchTime,
        rating: restaurant.rating,
        tips: restaurant.tips || []
      })
      
      currentTime += restaurant.duration + 15
    }
  })
  
  return activities
}

// Main itinerary generation function
export async function generateItinerary(formData: TripFormData): Promise<DayPlan[]> {
  const { destination, duration, interests, travelStyle, pace } = formData
  
  // Better destination matching
  const normalizedDestination = destination.toLowerCase().trim()
  
  // Create destination mapping for better matching
  const destinationMap: Record<string, string> = {
    'paris': 'paris',
    'paris france': 'paris',
    'london': 'london',
    'london uk': 'london',
    'london england': 'london',
    'new york': 'new york',
    'new york city': 'new york',
    'nyc': 'new york',
    'new york usa': 'new york',
    'rome': 'rome',
    'rome italy': 'rome',
    'barcelona': 'barcelona',
    'barcelona spain': 'barcelona',
    'amsterdam': 'amsterdam',
    'amsterdam netherlands': 'amsterdam',
    'tokyo': 'tokyo',
    'tokyo japan': 'tokyo',
    'dubai': 'dubai',
    'dubai uae': 'dubai',
    'singapore': 'singapore',
    'sydney': 'sydney',
    'sydney australia': 'sydney'
  }
  
  // Get the mapped destination or use a default
  const mappedDestination = destinationMap[normalizedDestination] || 'paris'
  
  // Get attractions and restaurants for the destination
  let attractions = attractionsDatabase[mappedDestination] || attractionsDatabase['paris']
  let restaurants = restaurantsDatabase[mappedDestination] || restaurantsDatabase['paris']
  
  // Filter attractions based on interests
  const filteredAttractions = attractions.filter(attraction => {
    if (interests.includes('culture') && (attraction.type === 'attraction' || attraction.description.includes('museum'))) {
      return true
    }
    if (interests.includes('history') && attraction.description.includes('historic')) {
      return true
    }
    if (interests.includes('nature') && attraction.description.includes('park')) {
      return true
    }
    // Default to include if no specific interest matches
    return true
  })
  
  // Adjust costs based on travel style
  const costMultiplier = travelStyle === 'budget' ? 0.7 : travelStyle === 'luxury' ? 1.5 : 1.0
  
  filteredAttractions.forEach(attraction => {
    attraction.estimatedCost = Math.round(attraction.estimatedCost * costMultiplier)
  })
  
  restaurants.forEach(restaurant => {
    restaurant.estimatedCost = Math.round(restaurant.estimatedCost * costMultiplier)
  })
  
  // Group nearby attractions
  const attractionGroups = groupNearbyAttractions(filteredAttractions)
  
  // Generate daily itineraries
  const dayPlans: DayPlan[] = []
  const attractionsPerDay = Math.ceil(filteredAttractions.length / duration)
  
  for (let day = 1; day <= duration; day++) {
    const dayAttractions = filteredAttractions.slice(
      (day - 1) * attractionsPerDay, 
      day * attractionsPerDay
    )
    
    const dayRestaurants = restaurants.slice(0, 2) // 2 restaurants per day max
    
    const activities = generateDayItinerary(dayAttractions, dayRestaurants, pace, day)
    
    const totalCost = activities.reduce((sum, activity) => sum + activity.estimatedCost, 0)
    const totalTravelTime = activities.length * 30 // 30 min between activities
    
    const dayPlan: DayPlan = {
      day,
      date: new Date(Date.now() + (day - 1) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      activities,
      totalEstimatedCost: totalCost,
      totalTravelTime,
      summary: `Explore ${dayAttractions.length} amazing attractions including ${dayAttractions[0]?.name || 'the city highlights'}. Enjoy local cuisine and experience the best of ${destination}.`
    }
    
    dayPlans.push(dayPlan)
  }
  
  return dayPlans
}
