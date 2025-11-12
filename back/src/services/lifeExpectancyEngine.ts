import { AnalysisResult, AnalysisData, BiometricAnalysis, RiskFactor, Recommendation } from '../types'

interface ExtendedAnalysisData extends AnalysisData {
  nameAnalysis?: any
  biometricAnalysis?: BiometricAnalysis
  userId?: string
}

class LifeExpectancyEngine {
  private readonly BASE_LIFE_EXPECTANCY = 76 // Expectativa média no Brasil

  async calculateLifeExpectancy(data: ExtendedAnalysisData): Promise<AnalysisResult> {
    try {
      // 1. Calcular idade estimada atual
      const currentAge = this.estimateCurrentAge(data)

      // 2. Calcular expectativa base
      let estimatedLifespan = this.BASE_LIFE_EXPECTANCY

      // 3. Aplicar fatores de análise
      const nameAdjustment = this.calculateNameAdjustment(data.nameAnalysis)
      const biometricAdjustment = this.calculateBiometricAdjustment(data.biometricAnalysis)
      const medicalAdjustment = this.calculateMedicalAdjustment(data.medicalHistory)
      const familyAdjustment = this.calculateFamilyAdjustment(data.familyHistory)
      const lifestyleAdjustment = this.calculateLifestyleAdjustment(data.lifestyle)

      // 4. Aplicar ajustes
      estimatedLifespan += nameAdjustment
      estimatedLifespan += biometricAdjustment
      estimatedLifespan += medicalAdjustment
      estimatedLifespan += familyAdjustment
      estimatedLifespan += lifestyleAdjustment

      // 5. Garantir limites realistas
      estimatedLifespan = Math.max(currentAge + 1, Math.min(120, estimatedLifespan))

      // 6. Calcular fatores de risco e recomendações
      const riskFactors = this.calculateRiskFactors(data)
      const recommendations = this.generateRecommendations(data, riskFactors)

      // 7. Calcular confiança da análise
      const confidence = this.calculateConfidence(data)

      const result: AnalysisResult = {
        estimatedLifespan: Math.round(estimatedLifespan),
        currentAge: currentAge,
        yearsRemaining: Math.round(estimatedLifespan - currentAge),
        confidence: Math.round(confidence),
        riskFactors,
        recommendations,
        breakdown: {
          baseLifespan: this.BASE_LIFE_EXPECTANCY,
          nameAnalysis: data.nameAnalysis || { estimatedAge: 0, confidence: 0, source: 'agify' },
          biometricAnalysis: {
            estimatedAge: data.biometricAnalysis?.estimatedAge || 0,
            confidence: data.biometricAnalysis?.confidence || 0,
            factors: data.biometricAnalysis?.factors || []
          },
          medicalFactor: medicalAdjustment,
          familyFactor: familyAdjustment,
          lifestyleFactor: lifestyleAdjustment
        },
        timestamp: new Date()
      }

      return result
    } catch (error) {
      console.error('Erro no cálculo de expectativa de vida:', error)
      throw new Error('Erro interno no cálculo')
    }
  }

  async calculateQuickAnalysis(data: any): Promise<AnalysisResult> {
    // Análise simplificada sem fotos
    return this.calculateLifeExpectancy({
      ...data,
      photos: [],
      biometricAnalysis: {
        estimatedAge: 0,
        confidence: 0,
        features: {
          skinHealth: 75,
          eyeArea: 75,
          facialSymmetry: 75,
          overallHealth: 75
        },
        factors: ['quick_analysis']
      }
    })
  }

  private estimateCurrentAge(data: ExtendedAnalysisData): number {
    // Priorizar análise biométrica se disponível
    if (data.biometricAnalysis && data.biometricAnalysis.confidence > 50) {
      return data.biometricAnalysis.estimatedAge
    }

    // Usar análise do nome como fallback
    if (data.nameAnalysis && data.nameAnalysis.estimatedAge) {
      return Math.max(18, data.nameAnalysis.estimatedAge)
    }

    // Fallback padrão
    return 35
  }

  private calculateNameAdjustment(nameAnalysis: any): number {
    if (!nameAnalysis || !nameAnalysis.confidence) return 0
    
    // Ajuste baseado na confiança da análise do nome
    const confidenceFactor = nameAnalysis.confidence / 100
    return (nameAnalysis.estimatedAge - this.BASE_LIFE_EXPECTANCY) * confidenceFactor * 0.1
  }

  private calculateBiometricAdjustment(biometricAnalysis?: BiometricAnalysis): number {
    if (!biometricAnalysis) return 0

    const features = biometricAnalysis.features
    const avgHealth = (features.skinHealth + features.eyeArea + 
                      features.facialSymmetry + features.overallHealth) / 4

    // Saúde acima da média = expectativa maior
    const healthFactor = (avgHealth - 75) / 75 // Normalizar em torno de 75
    return healthFactor * 3 // Máximo 3 anos de ajuste
  }

  private calculateMedicalAdjustment(medicalHistory: any): number {
    let adjustment = 0

    // Doenças crônicas reduzem expectativa
    if (medicalHistory.chronicDiseases) {
      const severeDiseases = ['diabetes', 'hipertensão', 'câncer', 'doença cardíaca']
      const hasSevere = medicalHistory.chronicDiseases.some((disease: string) => 
        severeDiseases.some(severe => disease.toLowerCase().includes(severe))
      )
      
      if (hasSevere) adjustment -= 5
      adjustment -= medicalHistory.chronicDiseases.length * 0.5
    }

    // Checkups regulares aumentam expectativa
    if (medicalHistory.lastCheckup) {
      const monthsSinceCheckup = Math.floor(
        (Date.now() - new Date(medicalHistory.lastCheckup).getTime()) / (1000 * 60 * 60 * 24 * 30)
      )
      
      if (monthsSinceCheckup <= 12) adjustment += 2
      else if (monthsSinceCheckup <= 24) adjustment += 1
    }

    return adjustment
  }

  private calculateFamilyAdjustment(familyHistory: any): number {
    let adjustment = 0

    // Longevidade dos pais
    if (familyHistory.parentsLifespan) {
      const { mother, father } = familyHistory.parentsLifespan
      if (mother && mother > 0) {
        adjustment += (mother - this.BASE_LIFE_EXPECTANCY) * 0.2
      }
      if (father && father > 0) {
        adjustment += (father - this.BASE_LIFE_EXPECTANCY) * 0.2
      }
    }

    // Doenças familiares
    if (familyHistory.familyDiseases && familyHistory.familyDiseases.length > 0) {
      adjustment -= familyHistory.familyDiseases.length * 1.5
    }

    return adjustment
  }

  private calculateLifestyleAdjustment(lifestyle: any): number {
    let adjustment = 0

    // Tabagismo
    switch (lifestyle.smoking) {
      case 'current': adjustment -= 8; break
      case 'former': adjustment -= 3; break
      case 'never': adjustment += 2; break
    }

    // Álcool
    switch (lifestyle.alcohol) {
      case 'never': adjustment += 1; break
      case 'rarely': adjustment += 0.5; break
      case 'moderate': adjustment -= 1; break
      case 'heavy': adjustment -= 5; break
    }

    // Exercício
    switch (lifestyle.exercise) {
      case 'intense': adjustment += 4; break
      case 'moderate': adjustment += 3; break
      case 'light': adjustment += 1; break
      case 'none': adjustment -= 3; break
    }

    // Dieta
    switch (lifestyle.diet) {
      case 'excellent': adjustment += 3; break
      case 'good': adjustment += 2; break
      case 'average': adjustment += 0; break
      case 'poor': adjustment -= 3; break
    }

    // Estresse
    switch (lifestyle.stress) {
      case 'low': adjustment += 2; break
      case 'moderate': adjustment += 0; break
      case 'high': adjustment -= 4; break
    }

    // Sono
    if (lifestyle.sleep >= 7 && lifestyle.sleep <= 9) {
      adjustment += 2
    } else if (lifestyle.sleep < 6 || lifestyle.sleep > 10) {
      adjustment -= 2
    }

    return adjustment
  }

  private calculateRiskFactors(data: ExtendedAnalysisData): RiskFactor[] {
    const riskFactors: RiskFactor[] = []

    // Fatores de risco baseados no estilo de vida
    if (data.lifestyle.smoking === 'current') {
      riskFactors.push({
        factor: 'Tabagismo',
        impact: 'high',
        description: 'O tabagismo é um dos maiores fatores de risco para diversas doenças',
        yearsImpact: -8
      })
    }

    if (data.lifestyle.exercise === 'none') {
      riskFactors.push({
        factor: 'Sedentarismo',
        impact: 'moderate',
        description: 'A falta de exercício regular aumenta o risco de doenças cardiovasculares',
        yearsImpact: -3
      })
    }

    if (data.lifestyle.stress === 'high') {
      riskFactors.push({
        factor: 'Estresse Alto',
        impact: 'moderate',
        description: 'Estresse crônico pode acelerar o envelhecimento e aumentar riscos de saúde',
        yearsImpact: -4
      })
    }

    return riskFactors
  }

  private generateRecommendations(data: ExtendedAnalysisData, riskFactors: RiskFactor[]): Recommendation[] {
    const recommendations: Recommendation[] = []

    // Recomendações baseadas nos fatores de risco
    if (data.lifestyle.smoking === 'current') {
      recommendations.push({
        category: 'lifestyle',
        title: 'Parar de Fumar',
        description: 'Abandonar o cigarro é a mudança mais impactante que você pode fazer',
        priority: 'high',
        potentialYearsGained: 8
      })
    }

    if (data.lifestyle.exercise === 'none' || data.lifestyle.exercise === 'light') {
      recommendations.push({
        category: 'lifestyle',
        title: 'Aumentar Atividade Física',
        description: 'Exercícios regulares podem adicionar anos à sua vida',
        priority: 'high',
        potentialYearsGained: 3
      })
    }

    if (data.lifestyle.diet === 'poor' || data.lifestyle.diet === 'average') {
      recommendations.push({
        category: 'lifestyle',
        title: 'Melhorar Alimentação',
        description: 'Uma dieta balanceada rica em frutas e vegetais melhora a longevidade',
        priority: 'medium',
        potentialYearsGained: 2
      })
    }

    // Sempre incluir recomendação de checkup
    recommendations.push({
      category: 'medical',
      title: 'Checkup Médico Regular',
      description: 'Exames preventivos podem detectar problemas precocemente',
      priority: 'medium',
      potentialYearsGained: 2
    })

    return recommendations
  }

  private calculateConfidence(data: ExtendedAnalysisData): number {
    let confidence = 60 // Base de confiança

    // Mais dados = maior confiança
    if (data.photos && data.photos.length === 3) confidence += 15
    if (data.biometricAnalysis) confidence += data.biometricAnalysis.confidence * 0.2
    if (data.medicalHistory) confidence += 10
    if (data.familyHistory) confidence += 10
    if (data.lifestyle) confidence += 5

    return Math.min(95, confidence)
  }
}

export const lifeExpectancyEngine = new LifeExpectancyEngine()