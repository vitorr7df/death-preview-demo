import { Router } from 'express'
import { userController } from '../controllers/userController'
import { authenticateToken } from '../middleware/auth'

const router = Router()

// Todas as rotas de usuário requerem autenticação
router.use(authenticateToken)

// Obter perfil do usuário
router.get('/profile', userController.getProfile)

// Atualizar perfil do usuário
router.put('/profile', userController.updateProfile)

// Obter estatísticas do usuário
router.get('/stats', userController.getStats)

export default router