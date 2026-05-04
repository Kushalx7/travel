import { Request, Response } from 'express'
import { ApiResponse } from '../types'
import { calculateBudget } from '../services/budgetService'
import { generateItinerary } from '../services/itineraryService'

export const budgetController = {
  // Calculate trip budget
  calculateBudget: async (req: Request, res: Response): Promise<void> => {
    try {
      const { budget, duration, travelStyle, destination, interests, pace } = req.body
      
      // Generate a sample itinerary to calculate real costs
      const formData = {
        destination,
        duration,
        budget,
        startingLocation: destination,
        interests: interests || [],
        travelStyle,
        pace: pace || 'balanced'
      }
      
      const itinerary = await generateItinerary(formData)
      const budgetBreakdown = calculateBudget(budget, travelStyle, itinerary)
      
      const response: ApiResponse = {
        success: true,
        data: budgetBreakdown
      }
      res.json(response)
    } catch (error) {
      console.error('Error calculating budget:', error)
      const response: ApiResponse = {
        success: false,
        error: 'Failed to calculate budget'
      }
      res.status(500).json(response)
    }
  },

  // Get budget recommendations
  getRecommendations: async (req: Request, res: Response): Promise<void> => {
    try {
      // TODO: Implement budget recommendations logic
      const { budget, destination, travelStyle } = req.query
      
      const recommendations = [
        'Book flights 2-3 months in advance for better prices',
        'Consider traveling during the shoulder season for lower costs',
        'Look for free walking tours and attractions',
        'Use budget comparison websites for accommodations',
        'Consider vacation rentals for longer stays'
      ]
      
      const response: ApiResponse = {
        success: true,
        data: { recommendations }
      }
      res.json(response)
    } catch (error) {
      const response: ApiResponse = {
        success: false,
        error: 'Failed to get recommendations'
      }
      res.status(500).json(response)
    }
  },

  // Compare budget options
  compareBudgetOptions: async (req: Request, res: Response): Promise<void> => {
    try {
      // TODO: Implement budget comparison logic
      const { budget, destination, duration } = req.body
      
      const comparisons = {
        budget: {
          totalCost: budget * 0.7,
          accommodation: 'Hostels or budget hotels',
          food: 'Local restaurants and street food',
          transport: 'Public transportation',
          activities: 'Free attractions and walking tours'
        },
        standard: {
          totalCost: budget,
          accommodation: 'Mid-range hotels',
          food: 'Mix of restaurants and local cuisine',
          transport: 'Mix of public transport and occasional taxis',
          activities: 'Paid attractions and some guided tours'
        },
        luxury: {
          totalCost: budget * 1.5,
          accommodation: 'Luxury hotels or resorts',
          food: 'Fine dining restaurants',
          transport: 'Private transfers or rental cars',
          activities: 'Premium experiences and private tours'
        }
      }
      
      const response: ApiResponse = {
        success: true,
        data: comparisons
      }
      res.json(response)
    } catch (error) {
      const response: ApiResponse = {
        success: false,
        error: 'Failed to compare budget options'
      }
      res.status(500).json(response)
    }
  }
}
