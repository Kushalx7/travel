import { Router } from 'express'
import { userController } from '../controllers/userController'

const router = Router()

// Update user profile
router.put('/profile', userController.updateProfile)

// Get user preferences
router.get('/preferences', userController.getPreferences)

// Update user preferences
router.put('/preferences', userController.updatePreferences)

// Delete user account
router.delete('/account', userController.deleteAccount)

export default router
