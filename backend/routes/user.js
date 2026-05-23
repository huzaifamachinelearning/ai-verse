import express from 'express'
import { getMe, updateProfile } from '../controllers/authController.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.get('/me', protect, getMe)
router.put('/me', protect, updateProfile)

export default router