import { Request, Response, NextFunction } from 'express'
import { createError } from './errorHandler'

export const validateAnalysisData = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { fullName, medicalHistory, familyHistory, lifestyle, photos } = req.body

    // Debug: Log dos dados recebidos
    console.log('🔍 Dados recebidos:', {
      fullName: `"${fullName}"`,
      fullNameType: typeof fullName,
      fullNameLength: fullName?.length,
      hasPhotos: !!photos,
      photosLength: photos?.length
    })

    // Validar nome completo
    if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
      throw createError('Nome completo é obrigatório e deve ter pelo menos 2 caracteres', 400)
    }

    // Validar fotos (apenas para análise completa)
    if (req.path === '/complete') {
      if (!photos || !Array.isArray(photos) || photos.length !== 3) {
        throw createError('São necessárias exatamente 3 fotos', 400)
      }
    }

    // Validar histórico médico
    if (!medicalHistory || typeof medicalHistory !== 'object') {
      throw createError('Histórico médico é obrigatório', 400)
    }

    // Validar histórico familiar
    if (!familyHistory || typeof familyHistory !== 'object') {
      throw createError('Histórico familiar é obrigatório', 400)
    }

    // Validar dados de estilo de vida
    if (!lifestyle || typeof lifestyle !== 'object') {
      throw createError('Dados de estilo de vida são obrigatórios', 400)
    }

    // Validações específicas de estilo de vida
    const validSmokingOptions = ['never', 'former', 'current']
    const validAlcoholOptions = ['never', 'rarely', 'moderate', 'heavy']
    const validExerciseOptions = ['none', 'light', 'moderate', 'intense']
    const validDietOptions = ['poor', 'average', 'good', 'excellent']
    const validStressOptions = ['low', 'moderate', 'high']

    if (!validSmokingOptions.includes(lifestyle.smoking)) {
      throw createError('Opção de tabagismo inválida', 400)
    }

    if (!validAlcoholOptions.includes(lifestyle.alcohol)) {
      throw createError('Opção de consumo de álcool inválida', 400)
    }

    if (!validExerciseOptions.includes(lifestyle.exercise)) {
      throw createError('Opção de exercício inválida', 400)
    }

    if (!validDietOptions.includes(lifestyle.diet)) {
      throw createError('Opção de dieta inválida', 400)
    }

    if (!validStressOptions.includes(lifestyle.stress)) {
      throw createError('Opção de nível de estresse inválida', 400)
    }

    if (!lifestyle.sleep || lifestyle.sleep < 0 || lifestyle.sleep > 24) {
      throw createError('Horas de sono devem estar entre 0 e 24', 400)
    }

    next()
  } catch (error) {
    next(error)
  }
}

export const validateGoogleToken = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { token } = req.body

    if (!token || typeof token !== 'string') {
      throw createError('Token do Google é obrigatório', 400)
    }

    next()
  } catch (error) {
    next(error)
  }
}