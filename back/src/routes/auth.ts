import { Router } from 'express'
import { authController } from '../controllers/authController'
import { validateGoogleToken } from '../middleware/validation'
import { authenticateToken } from '../middleware/auth'

const router = Router()

// Autenticação com Google
router.post('/google', validateGoogleToken, authController.googleAuth)

// Refresh token
router.post('/refresh', authController.refreshToken)

// Logout
router.post('/logout', authController.logout)

// Verificar token
router.get('/verify', authenticateToken, authController.verifyToken)

export default router