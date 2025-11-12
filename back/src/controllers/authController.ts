import { Request, Response, NextFunction } from 'express'
import { ApiResponse, User } from '../types'
import { generateTokens } from '../middleware/auth'
import { createError } from '../middleware/errorHandler'
import { OAuth2Client } from 'google-auth-library'
import { UserModel } from '../db/models/User'

class AuthController {
  async googleAuth(req: Request, res: Response, next: NextFunction) {
    try {
      const { token } = req.body

      const clientId = process.env.GOOGLE_CLIENT_ID
      if (!clientId) throw createError('GOOGLE_CLIENT_ID não configurado', 500)

      const client = new OAuth2Client(clientId)
      const ticket = await client.verifyIdToken({ idToken: token, audience: clientId })
      const payload = ticket.getPayload()
      if (!payload || !payload.sub || !payload.email) {
        throw createError('Token do Google inválido', 401)
      }

      // Upsert usuário
      const [user] = await UserModel.upsert({
        googleId: payload.sub,
        email: payload.email,
        name: payload.name || payload.email.split('@')[0],
        picture: payload.picture || null
      }, { returning: true })

      const userEntity: User = {
        id: user.get('id') as string,
        email: user.get('email') as string,
        name: user.get('name') as string,
        picture: (user.get('picture') as string) || undefined,
        googleId: user.get('googleId') as string,
        createdAt: user.get('createdAt') as Date,
        updatedAt: user.get('updatedAt') as Date
      }

      const tokens = generateTokens(userEntity)

      const response: ApiResponse<{
        user: User
        accessToken: string
        refreshToken: string
      }> = {
        success: true,
        data: {
          user: userEntity,
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken
        },
        message: 'Autenticação realizada com sucesso'
      }

      res.json(response)
    } catch (error) {
      next(error)
    }
  }

  async refreshToken(req: Request, res: Response, next: NextFunction) {
    try {
      const { refreshToken } = req.body

      if (!refreshToken) {
        throw createError('Refresh token é obrigatório', 400)
      }

      const secret = process.env.JWT_SECRET
      if (!secret) throw createError('Configuração de JWT inválida', 500)

      const jwt = (await import('jsonwebtoken')).default

      let decoded: any
      try {
        decoded = jwt.verify(refreshToken, secret)
      } catch (e) {
        throw createError('Refresh token inválido ou expirado', 403)
      }

      // Buscar usuário pelo id contido no refresh token
      const user = await UserModel.findByPk(decoded.id)
      if (!user) throw createError('Usuário não encontrado', 404)

      const userEntity: User = {
        id: user.get('id') as string,
        email: user.get('email') as string,
        name: user.get('name') as string,
        picture: (user.get('picture') as string) || undefined,
        googleId: user.get('googleId') as string,
        createdAt: user.get('createdAt') as Date,
        updatedAt: user.get('updatedAt') as Date
      }

      const tokens = generateTokens(userEntity)

      const response: ApiResponse<{ accessToken: string; refreshToken: string }> = {
        success: true,
        data: {
          accessToken: tokens.accessToken,
          refreshToken: tokens.refreshToken
        },
        message: 'Token renovado com sucesso'
      }

      res.json(response)
    } catch (error) {
      next(error)
    }
  }

  async logout(req: Request, res: Response, next: NextFunction) {
    try {
      // TODO: Implementar logout (invalidar tokens)
      
      const response: ApiResponse = {
        success: true,
        message: 'Logout realizado com sucesso'
      }

      res.json(response)
    } catch (error) {
      next(error)
    }
  }

  async verifyToken(req: Request, res: Response, next: NextFunction) {
    try {
      // Se chegou até aqui, o token é válido (middleware de auth)
      const response: ApiResponse<{ valid: boolean, user?: User }> = {
        success: true,
        data: {
          valid: true,
          user: req.user
        },
        message: 'Token válido'
      }

      res.json(response)
    } catch (error) {
      next(error)
    }
  }
}

export const authController = new AuthController()