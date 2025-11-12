import { Request, Response, NextFunction } from 'express'
import { ApiResponse, User } from '../types'
import { createError } from '../middleware/errorHandler'

class UserController {
  async getProfile(req: Request, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        throw createError('Usuário não encontrado', 404)
      }

      const response: ApiResponse<User> = {
        success: true,
        data: req.user,
        message: 'Perfil recuperado com sucesso'
      }

      res.json(response)
    } catch (error) {
      next(error)
    }
  }

  async updateProfile(req: Request, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        throw createError('Usuário não encontrado', 404)
      }

      const { name } = req.body

      // TODO: Implementar atualização no banco de dados
      const updatedUser: User = {
        ...req.user,
        name: name || req.user.name,
        updatedAt: new Date()
      }

      const response: ApiResponse<User> = {
        success: true,
        data: updatedUser,
        message: 'Perfil atualizado com sucesso'
      }

      res.json(response)
    } catch (error) {
      next(error)
    }
  }

  async getStats(req: Request, res: Response, next: NextFunction) {
    try {
      if (!req.user) {
        throw createError('Usuário não encontrado', 404)
      }

      // TODO: Implementar busca real de estatísticas
      const stats = {
        totalAnalyses: 0,
        lastAnalysis: null,
        averageLifeExpectancy: 0,
        improvementTrend: 'stable' as 'improving' | 'stable' | 'declining'
      }

      const response: ApiResponse<typeof stats> = {
        success: true,
        data: stats,
        message: 'Estatísticas recuperadas com sucesso'
      }

      res.json(response)
    } catch (error) {
      next(error)
    }
  }
}

export const userController = new UserController()