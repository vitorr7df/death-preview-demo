import { Router } from 'express'
import multer from 'multer'
import { analysisController } from '../controllers/analysisController'
import { validateAnalysisData } from '../middleware/validation'
import { authenticateToken } from '../middleware/auth'

const router = Router()

// Configuração do multer para upload de imagens
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: parseInt(process.env.MAX_PHOTO_SIZE || '5242880'), // 5MB default
    files: 3
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = process.env.ALLOWED_IMAGE_TYPES?.split(',') || 
      ['image/jpeg', 'image/png', 'image/webp']
    
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true)
    } else {
      cb(new Error('Tipo de arquivo não permitido. Use JPEG, PNG ou WebP.'))
    }
  }
})

// Rota para análise completa (primeira vez)
router.post('/complete',
  validateAnalysisData,
  analysisController.performCompleteAnalysis
)

// Rota para análise rápida (usuários logados)
router.post('/quick',
  authenticateToken,
  validateAnalysisData,
  analysisController.performQuickAnalysis
)

// Rota para verificar se usuário já fez primeira análise
router.get('/check-first-time', analysisController.checkFirstTime)

// Rota para buscar histórico de análises (usuário logado)
router.get('/history', authenticateToken, analysisController.getAnalysisHistory)

export default router