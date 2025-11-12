// Tipos para análise de expectativa de vida
export interface AnalysisData {
  fullName: string
  age?: number
  photos: string[] // Agora são strings base64 em vez de arquivos
  medicalHistory: MedicalHistory
  familyHistory: FamilyHistory
  lifestyle: LifestyleData
}

export interface MedicalHistory {
  chronicDiseases: string[]
  allergies: string[]
  medications: string[]
  surgeries: string[]
  lastCheckup?: Date
}

export interface FamilyHistory {
  parentsLifespan: {
    mother?: number
    father?: number
  }
  grandparentsLifespan: {
    maternalGrandmother?: number
    maternalGrandfather?: number
    paternalGrandmother?: number
    paternalGrandfather?: number
  }
  familyDiseases: string[]
}

export interface LifestyleData {
  smoking: 'never' | 'former' | 'current'
  alcohol: 'never' | 'rarely' | 'moderate' | 'heavy'
  exercise: 'none' | 'light' | 'moderate' | 'intense'
  diet: 'poor' | 'average' | 'good' | 'excellent'
  stress: 'low' | 'moderate' | 'high'
  sleep: number // horas por noite
}

// Resultado da análise
export interface AnalysisResult {
  estimatedLifespan: number
  currentAge: number
  yearsRemaining: number
  confidence: number // 0-100
  riskFactors: RiskFactor[]
  recommendations: Recommendation[]
  breakdown: AnalysisBreakdown
  timestamp: Date
}

export interface RiskFactor {
  factor: string
  impact: 'low' | 'moderate' | 'high'
  description: string
  yearsImpact: number
}

export interface Recommendation {
  category: 'lifestyle' | 'medical' | 'preventive'
  title: string
  description: string
  priority: 'low' | 'medium' | 'high'
  potentialYearsGained: number
}

export interface AnalysisBreakdown {
  baseLifespan: number
  nameAnalysis: {
    estimatedAge: number
    confidence: number
    source: 'agify'
  }
  biometricAnalysis: {
    estimatedAge: number
    confidence: number
    factors: string[]
  }
  medicalFactor: number
  familyFactor: number
  lifestyleFactor: number
}

// Tipos para usuário
export interface User {
  id: string
  email: string
  name: string
  picture?: string
  googleId: string
  createdAt: Date
  updatedAt: Date
}

export interface UserSession {
  user: User
  token: string
  refreshToken: string
  expiresAt: Date
}

// Tipos para resposta da API Agify
export interface AgifyResponse {
  name: string
  age: number
  count: number
}

// Tipos para análise de imagem (placeholder para futura implementação)
export interface BiometricAnalysis {
  estimatedAge: number
  confidence: number
  features: {
    skinHealth: number
    eyeArea: number
    facialSymmetry: number
    overallHealth: number
  }
  factors?: string[]
}

// Tipos para resposta da API
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}