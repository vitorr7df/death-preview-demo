import axios from 'axios'
import { AgifyResponse } from '../types'
import { createError } from '../middleware/errorHandler'

class AgifyService {
  private readonly baseURL: string

  constructor() {
    this.baseURL = process.env.AGIFY_API_URL || 'https://api.agify.io'
  }

  async analyzeByName(fullName: string) {
    try {
      // Extrair primeiro nome para análise
      const firstName = fullName.trim().split(' ')[0].toLowerCase()

      const response = await axios.get<AgifyResponse>(`${this.baseURL}`, {
        params: { name: firstName },
        timeout: 5000
      })

      const data = response.data

      if (!data.age) {
        // Se não encontrar idade, usar média global
        return {
          estimatedAge: 75, // Expectativa média mundial
          confidence: 20,
          source: 'agify' as const,
          originalData: data
        }
      }

      // Calcular expectativa de vida baseada na idade estimada
      // Fórmula simplificada: expectativa = idade_estimada + fator_regional
      const baseLifeExpectancy = data.age + 2 // Fator conservador

      return {
        estimatedAge: baseLifeExpectancy,
        confidence: Math.min(data.count / 100, 95), // Máximo 95% confiança
        source: 'agify' as const,
        originalData: data
      }
    } catch (error) {
      console.error('Erro na API Agify:', error)
      
      // Fallback se API falhar
      return {
        estimatedAge: 75,
        confidence: 10,
        source: 'agify' as const,
        originalData: null
      }
    }
  }

  async analyzeBatch(names: string[]) {
    try {
      const results = await Promise.all(
        names.map(name => this.analyzeByName(name))
      )

      return results
    } catch (error) {
      throw createError('Erro ao analisar múltiplos nomes', 500)
    }
  }
}

export const agifyService = new AgifyService()