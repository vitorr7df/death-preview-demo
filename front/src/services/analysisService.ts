import { authService } from './authService'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3002/api'

interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export class AnalysisService {
  private async makeRequest<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<T> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result: ApiResponse<T> = await response.json()
      
      if (!result.success) {
        throw new Error(result.error || 'Erro na requisição')
      }

      return result.data as T
    } catch (error) {
      console.error('API Error:', error)
      throw error
    }
  }

  async performCompleteAnalysis(data: {
    fullName: string
    medicalHistory: any
    familyHistory: any
    lifestyle: any
    photos: File[]
  }) {
    try {
      // Converter fotos para base64
      const photosBase64 = await Promise.all(
        data.photos.map(photo => this.fileToBase64(photo))
      )

      const payload = {
        fullName: data.fullName,
        medicalHistory: data.medicalHistory,
        familyHistory: data.familyHistory,
        lifestyle: data.lifestyle,
        photos: photosBase64
      }

      const response = await fetch(`${API_BASE_URL}/analysis/complete`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result: ApiResponse = await response.json()
      
      if (!result.success) {
        throw new Error(result.error || 'Erro na análise')
      }

      return result.data
    } catch (error) {
      console.error('Erro na análise completa:', error)
      throw error
    }
  }

  // Método auxiliar para converter File para base64
  private fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = error => reject(error)
    })
  }

  async performQuickAnalysis(data: any) {
    const token = await authService.getAccessToken()
    if (!token) {
      throw new Error('Usuário não autenticado')
    }

    return this.makeRequest('/analysis/quick', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
  }

  async checkFirstTime(): Promise<{ isFirstTime: boolean }> {
    const hasFirstAnalysis = localStorage.getItem('hasFirstAnalysis') === 'true'
    
    return this.makeRequest('/analysis/check-first-time', {
      method: 'GET',
      headers: {
        'X-First-Analysis': hasFirstAnalysis.toString()
      }
    })
  }

  async getAnalysisHistory() {
    const token = await authService.getAccessToken()
    if (!token) {
      throw new Error('Usuário não autenticado')
    }

    return this.makeRequest('/analysis/history', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })
  }

  // Método para simular análise offline (fallback)
  async simulateAnalysis(data: any) {
    // Simular delay de processamento
    await new Promise(resolve => setTimeout(resolve, 3000))

    // Gerar resultado simulado
    const mockResult = {
      estimatedLifespan: Math.floor(70 + Math.random() * 20), // 70-90 anos
      currentAge: data.age || Math.floor(25 + Math.random() * 40), // 25-65 anos
      yearsRemaining: 0,
      confidence: Math.floor(60 + Math.random() * 35), // 60-95%
      riskFactors: this.generateMockRiskFactors(data),
      recommendations: this.generateMockRecommendations(data),
      breakdown: {
        baseLifespan: 76,
        nameAnalysis: {
          estimatedAge: Math.floor(70 + Math.random() * 15),
          confidence: Math.floor(50 + Math.random() * 40),
          source: 'agify'
        },
        biometricAnalysis: {
          estimatedAge: Math.floor(30 + Math.random() * 30),
          confidence: Math.floor(70 + Math.random() * 25),
          factors: ['skin_health', 'facial_symmetry']
        },
        medicalFactor: Math.floor(-5 + Math.random() * 10),
        familyFactor: Math.floor(-3 + Math.random() * 6),
        lifestyleFactor: Math.floor(-8 + Math.random() * 12)
      },
      timestamp: new Date()
    }

    mockResult.yearsRemaining = mockResult.estimatedLifespan - mockResult.currentAge

    return mockResult
  }

  private generateMockRiskFactors(data: any) {
    const riskFactors = []

    if (data.lifestyle?.smoking === 'current') {
      riskFactors.push({
        factor: 'Tabagismo',
        impact: 'high' as const,
        description: 'O cigarro é um dos maiores fatores de risco para diversas doenças cardiovasculares e câncer.',
        yearsImpact: -8
      })
    }

    if (data.lifestyle?.exercise === 'none') {
      riskFactors.push({
        factor: 'Sedentarismo',
        impact: 'moderate' as const,
        description: 'A falta de atividade física regular aumenta significativamente os riscos de saúde.',
        yearsImpact: -3
      })
    }

    if (data.lifestyle?.stress === 'high') {
      riskFactors.push({
        factor: 'Estresse Elevado',
        impact: 'moderate' as const,
        description: 'Níveis altos de estresse crônico podem acelerar o envelhecimento celular.',
        yearsImpact: -4
      })
    }

    if (data.medicalHistory?.chronicDiseases?.length > 0) {
      riskFactors.push({
        factor: 'Doenças Crônicas',
        impact: 'high' as const,
        description: 'Presença de condições médicas crônicas que requerem monitoramento constante.',
        yearsImpact: -5
      })
    }

    return riskFactors
  }

  private generateMockRecommendations(data: any) {
    const recommendations = []

    if (data.lifestyle?.smoking === 'current') {
      recommendations.push({
        category: 'lifestyle' as const,
        title: 'Parar de Fumar Imediatamente',
        description: 'Abandonar o cigarro é a mudança mais impactante que você pode fazer para sua longevidade.',
        priority: 'high' as const,
        potentialYearsGained: 8
      })
    }

    if (data.lifestyle?.exercise === 'none' || data.lifestyle?.exercise === 'light') {
      recommendations.push({
        category: 'lifestyle' as const,
        title: 'Aumentar Atividade Física',
        description: 'Exercícios regulares de intensidade moderada podem adicionar anos significativos à sua vida.',
        priority: 'high' as const,
        potentialYearsGained: 4
      })
    }

    if (data.lifestyle?.diet === 'poor') {
      recommendations.push({
        category: 'lifestyle' as const,
        title: 'Melhorar Qualidade da Alimentação',
        description: 'Uma dieta rica em frutas, vegetais e grãos integrais está associada à maior longevidade.',
        priority: 'medium' as const,
        potentialYearsGained: 3
      })
    }

    recommendations.push({
      category: 'medical' as const,
      title: 'Check-ups Médicos Regulares',
      description: 'Exames preventivos regulares podem detectar problemas de saúde precocemente.',
      priority: 'medium' as const,
      potentialYearsGained: 2
    })

    if (data.lifestyle?.stress === 'high') {
      recommendations.push({
        category: 'preventive' as const,
        title: 'Técnicas de Gerenciamento de Estresse',
        description: 'Meditação, yoga ou outras técnicas de relaxamento podem melhorar significativamente sua saúde.',
        priority: 'medium' as const,
        potentialYearsGained: 2
      })
    }

    return recommendations
  }
}

export const analysisService = new AnalysisService()