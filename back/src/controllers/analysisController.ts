import { Request, Response, NextFunction } from 'express'
import { AnalysisData, AnalysisResult, ApiResponse } from '../types'
import { agifyService } from '../services/agifyService'
import { biometricService } from '../services/biometricService'
import { lifeExpectancyEngine } from '../services/lifeExpectancyEngine'
import { createError } from '../middleware/errorHandler'
import { AnalysisModel } from '../db/models/Analysis'

class AnalysisController {
  async performCompleteAnalysis(req: Request, res: Response, next: NextFunction) {
    try {
      const analysisData: AnalysisData = {
        fullName: req.body.fullName,
        photos: req.body.photos || [], // Agora são strings base64
        medicalHistory: req.body.medicalHistory,
        familyHistory: req.body.familyHistory,
        lifestyle: req.body.lifestyle
      }

      // 1. Análise do nome via API Agify
      const nameAnalysis = await agifyService.analyzeByName(analysisData.fullName)

      // 2. Análise biométrica das fotos
      const biometricAnalysis = await biometricService.analyzePhotos(analysisData.photos)

      // 3. Cálculo da expectativa de vida
      const result = await lifeExpectancyEngine.calculateLifeExpectancy({
        ...analysisData,
        nameAnalysis,
        biometricAnalysis
      })

      // 4. Persistir (opcionalmente) se autenticado
      const userId = req.user?.id || null
      await AnalysisModel.create({
        userId,
        type: 'complete',
        fullName: analysisData.fullName,
        resultJson: result
      })

      const response: ApiResponse<AnalysisResult> = {
        success: true,
        data: result,
        message: 'Análise realizada com sucesso'
      }

      res.json(response)
    } catch (error) {
      next(error)
    }
  }

  async performQuickAnalysis(req: Request, res: Response, next: NextFunction) {
    try {
      // Verificar se usuário está autenticado
      if (!req.user) {
        throw createError('Usuário deve estar autenticado para análise rápida', 401)
      }

      const analysisData = {
        fullName: req.body.fullName,
        medicalHistory: req.body.medicalHistory,
        familyHistory: req.body.familyHistory,
        lifestyle: req.body.lifestyle,
        userId: req.user.id
      }

      // Análise rápida sem fotos (usando dados históricos do usuário)
      const result = await lifeExpectancyEngine.calculateQuickAnalysis(analysisData)

      // Persistir histórico
      await AnalysisModel.create({
        userId: req.user.id,
        type: 'quick',
        fullName: analysisData.fullName,
        resultJson: result
      })

      const response: ApiResponse<AnalysisResult> = {
        success: true,
        data: result,
        message: 'Análise rápida realizada com sucesso'
      }

      res.json(response)
    } catch (error) {
      next(error)
    }
  }

  async checkFirstTime(req: Request, res: Response, next: NextFunction) {
    try {
      // Verificar via header se já fez primeira análise
      const hasFirstAnalysis = req.headers['x-first-analysis'] === 'true'

      const response: ApiResponse<{ isFirstTime: boolean }> = {
        success: true,
        data: { isFirstTime: !hasFirstAnalysis },
        message: 'Status verificado com sucesso'
      }

      res.json(response)
    } catch (error) {
      next(error)
    }
  }

  async getAnalysisHistory(req: Request, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        throw createError('Usuário deve estar autenticado', 401)
      }

      const records = await AnalysisModel.findAll({
        where: { userId: req.user.id },
        order: [['createdAt', 'DESC']],
        limit: 50
      })

      const history: AnalysisResult[] = records.map(r => r.get('resultJson') as AnalysisResult)

      const response: ApiResponse<AnalysisResult[]> = {
        success: true,
        data: history,
        message: 'Histórico recuperado com sucesso'
      }

      res.json(response)
    } catch (error) {
      next(error)
    }
  }
}

export const analysisController = new AnalysisController()