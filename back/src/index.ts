// Configurar variáveis de ambiente PRIMEIRO
import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { errorHandler } from './middleware/errorHandler'
import { logger } from './middleware/logger'
import analysisRoutes from './routes/analysis'
import authRoutes from './routes/auth'
import userRoutes from './routes/user'
import { initDatabase } from './db'

const app = express()
const PORT = process.env.PORT || 3002

// Middleware de segurança
app.use(helmet())
app.use(cors({
  origin: process.env.NODE_ENV === 'production'
    ? ['https://your-domain.com']
    : ['http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}))

// Middleware de parsing
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Middleware de logging
app.use(logger)

// Rotas
app.use('/api/analysis', analysisRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/user', userRoutes)

// Rota de saúde
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Life Expectancy API is running',
    timestamp: new Date().toISOString()
  })
})

// Middleware de tratamento de erros
app.use(errorHandler)

// Rota 404
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' })
})

app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`)
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`)
  try {
    await initDatabase()
    console.log('🗄️  Database connected and synced')
  } catch (err) {
    console.error('❌ Database connection error:', err)
  }
})