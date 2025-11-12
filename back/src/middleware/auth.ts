import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { createError } from './errorHandler'
import { User } from '../types'

// Extend Request interface to include user
declare global {
  namespace Express {
    interface Request {
      user?: User
    }
  }
}

export const authenticateToken = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers['authorization']
    const token = authHeader && authHeader.split(' ')[1] // Bearer TOKEN

    if (!token) {
      throw createError('Token de acesso é obrigatório', 401)
    }

    const secret = process.env.JWT_SECRET
    if (!secret) {
      throw createError('Configuração de JWT inválida', 500)
    }

    jwt.verify(token, secret, (err, decoded) => {
      if (err) {
        throw createError('Token inválido ou expirado', 403)
      }

      req.user = decoded as User
      next()
    })
  } catch (error) {
    next(error)
  }
}

export const generateTokens = (user: User) => {
  const secret = process.env.JWT_SECRET
  if (!secret) {
    throw createError('Configuração de JWT inválida', 500)
  }

  const accessToken = jwt.sign(
    { 
      id: user.id, 
      email: user.email, 
      name: user.name 
    },
    secret,
    { expiresIn: '1h' }
  )

  const refreshToken = jwt.sign(
    { id: user.id },
    secret,
    { expiresIn: '7d' }
  )

  return { accessToken, refreshToken }
}