import { Router } from 'express'
import { authController } from '../controllers/authController'

const router = Router()

// Register new user
router.post('/register', authController.register)

// Login user
router.post('/login', authController.login)

// Logout user
router.post('/logout', authController.logout)

// Get current user
router.get('/me', authController.getCurrentUser)

export default router
