import { Router } from 'express'
import { tripController } from '../controllers/tripController'

const router = Router()

// Generate new trip itinerary
router.post('/generate', tripController.generateTrip)

// Get all user trips
router.get('/', tripController.getUserTrips)

// Get specific trip
router.get('/:id', tripController.getTripById)

// Update trip
router.put('/:id', tripController.updateTrip)

// Delete trip
router.delete('/:id', tripController.deleteTrip)

// Save trip
router.post('/:id/save', tripController.saveTrip)

export default router
