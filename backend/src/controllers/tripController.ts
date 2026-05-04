import { Request, Response } from 'express'
import { ApiResponse, TripFormData } from '../types'
import { generateItinerary } from '../services/itineraryService'
import { calculateBudget } from '../services/budgetService'
import Trip from '../models/Trip'

const formatTripResponse = (trip: any) => {
  const tripObject = trip.toObject ? trip.toObject() : trip

  return {
    ...tripObject,
    id: tripObject._id?.toString()
  }
}

export const tripController = {
  generateTrip: async (req: Request, res: Response): Promise<void> => {
    try {
      const formData: TripFormData = req.body

      const itinerary = await generateItinerary(formData)

      const budgetBreakdown = calculateBudget(
        formData.budget,
        formData.travelStyle,
        itinerary
      )

      const trip = await Trip.create({
        userId: 'demo_user',
        formData,
        itinerary,
        budgetBreakdown,
        status: 'generated'
      })

      const response: ApiResponse = {
        success: true,
        data: formatTripResponse(trip)
      }

      res.status(201).json(response)
    } catch (error) {
      console.error('Error generating trip:', error)

      const response: ApiResponse = {
        success: false,
        error: 'Failed to generate trip'
      }

      res.status(500).json(response)
    }
  },

  getUserTrips: async (_req: Request, res: Response): Promise<void> => {
    try {
      const trips = await Trip.find().sort({ createdAt: -1 })

      res.json({
        success: true,
        data: trips.map(formatTripResponse)
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to get user trips'
      })
    }
  },

  getTripById: async (req: Request, res: Response): Promise<void> => {
    try {
      const trip = await Trip.findById(req.params.id)

      if (!trip) {
        res.status(404).json({
          success: false,
          error: 'Trip not found'
        })
        return
      }

      res.json({
        success: true,
        data: formatTripResponse(trip)
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to get trip'
      })
    }
  },

  updateTrip: async (req: Request, res: Response): Promise<void> => {
    try {
      const trip = await Trip.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true
      })

      if (!trip) {
        res.status(404).json({
          success: false,
          error: 'Trip not found'
        })
        return
      }

      res.json({
        success: true,
        data: formatTripResponse(trip)
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to update trip'
      })
    }
  },

  deleteTrip: async (req: Request, res: Response): Promise<void> => {
    try {
      const trip = await Trip.findByIdAndDelete(req.params.id)

      if (!trip) {
        res.status(404).json({
          success: false,
          error: 'Trip not found'
        })
        return
      }

      res.json({
        success: true,
        data: { message: 'Trip deleted successfully' }
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to delete trip'
      })
    }
  },

  saveTrip: async (req: Request, res: Response): Promise<void> => {
    try {
      const trip = await Trip.findByIdAndUpdate(
        req.params.id,
        { status: 'saved' },
        {
          new: true,
          runValidators: true
        }
      )

      if (!trip) {
        res.status(404).json({
          success: false,
          error: 'Trip not found'
        })
        return
      }

      res.json({
        success: true,
        data: formatTripResponse(trip)
      })
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to save trip'
      })
    }
  }
}