import { DayPlan } from '../types'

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

// Calculate budget breakdown based on travel style and itinerary
export function calculateBudget(
  totalBudget: number, 
  travelStyle: 'budget' | 'standard' | 'luxury',
  itinerary: DayPlan[]
): BudgetBreakdown {
  // Calculate total estimated cost from itinerary
  const totalActivitiesCost = itinerary.reduce((sum, day) => sum + day.totalEstimatedCost, 0)
  
  // Budget allocation percentages based on travel style
  const allocations = {
    budget: {
      accommodation: 0.35,
      food: 0.25,
      transport: 0.15,
      attractions: 0.15,
      shopping: 0.05,
      miscellaneous: 0.05
    },
    standard: {
      accommodation: 0.40,
      food: 0.25,
      transport: 0.15,
      attractions: 0.15,
      shopping: 0.05,
      miscellaneous: 0.00
    },
    luxury: {
      accommodation: 0.45,
      food: 0.25,
      transport: 0.15,
      attractions: 0.10,
      shopping: 0.05,
      miscellaneous: 0.00
    }
  }
  
  const allocation = allocations[travelStyle]
  
  // Calculate estimated costs for each category
  const estimatedCosts = {
    accommodation: totalBudget * allocation.accommodation,
    food: totalBudget * allocation.food,
    transport: totalBudget * allocation.transport,
    attractions: totalActivitiesCost, // Use actual activity costs
    shopping: totalBudget * allocation.shopping,
    miscellaneous: totalBudget * allocation.miscellaneous
  }
  
  const estimatedTotal = Object.values(estimatedCosts).reduce((sum, cost) => sum + cost, 0)
  const buffer = totalBudget - estimatedTotal
  const isOverBudget = estimatedTotal > totalBudget
  
  // Create budget categories
  const categories = {
    accommodation: {
      allocated: totalBudget * allocation.accommodation,
      estimated: estimatedCosts.accommodation,
      percentage: allocation.accommodation * 100
    },
    food: {
      allocated: totalBudget * allocation.food,
      estimated: estimatedCosts.food,
      percentage: allocation.food * 100
    },
    transport: {
      allocated: totalBudget * allocation.transport,
      estimated: estimatedCosts.transport,
      percentage: allocation.transport * 100
    },
    attractions: {
      allocated: totalBudget * allocation.attractions,
      estimated: estimatedCosts.attractions,
      percentage: allocation.attractions * 100
    },
    shopping: {
      allocated: totalBudget * allocation.shopping,
      estimated: estimatedCosts.shopping,
      percentage: allocation.shopping * 100
    },
    miscellaneous: {
      allocated: totalBudget * allocation.miscellaneous,
      estimated: estimatedCosts.miscellaneous,
      percentage: allocation.miscellaneous * 100
    }
  }
  
  // Generate recommendations
  const recommendations: string[] = []
  
  if (isOverBudget) {
    recommendations.push('Consider reducing the trip duration or budget')
    recommendations.push('Look for free attractions and activities')
    recommendations.push('Consider budget accommodation options')
  } else if (buffer > totalBudget * 0.2) {
    recommendations.push('You have extra budget - consider upgrading experiences')
    recommendations.push('Add more activities or extend your stay')
  } else {
    recommendations.push('Budget is well balanced for your trip')
  }
  
  if (travelStyle === 'budget') {
    recommendations.push('Book accommodations in advance for better rates')
    recommendations.push('Consider public transportation passes')
    recommendations.push('Look for happy hour deals for dining')
  } else if (travelStyle === 'luxury') {
    recommendations.push('Consider premium experiences and guided tours')
    recommendations.push('Book fine dining reservations in advance')
    recommendations.push('Upgrade to premium transportation options')
  }
  
  return {
    totalBudget,
    estimatedTotal,
    categories,
    buffer,
    isOverBudget,
    recommendations
  }
}
