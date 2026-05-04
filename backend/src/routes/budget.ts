import { Router } from 'express'
import { budgetController } from '../controllers/budgetController'

const router = Router()

// Calculate trip budget
router.post('/calculate', budgetController.calculateBudget)

// Get budget recommendations
router.get('/recommendations', budgetController.getRecommendations)

// Compare budget options
router.post('/compare', budgetController.compareBudgetOptions)

export default router
