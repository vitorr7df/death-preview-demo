<template>
  <div class="analysis-results">
    <div v-if="loading" class="loading-state">
      <div class="loading-animation">
        <div class="ai-brain"></div>
      </div>
      <h3>Processando Análise...</h3>
      <p>Nossa IA está calculando sua expectativa de vida</p>
    </div>

    <div v-else-if="result" class="results-content">
      <!-- Main Result -->
      <div class="main-result">
        <div class="result-card primary">
          <div class="result-icon">⏳</div>
          <div class="result-content">
            <h2>Sua Expectativa de Vida</h2>
            <div class="lifespan-display">
              <span class="years">{{ result.estimatedLifespan }}</span>
              <span class="label">anos</span>
            </div>
            <p class="remaining-years">
              Aproximadamente <strong>{{ result.yearsRemaining }} anos</strong> restantes
            </p>
            <div class="confidence-badge">
              Confiança: {{ result.confidence }}%
            </div>
          </div>
        </div>
      </div>

      <!-- Analysis Breakdown -->
      <div class="breakdown-section">
        <h3>Detalhamento da Análise</h3>
        <div class="breakdown-cards">
          <div class="breakdown-card">
            <h4>🏃‍♂️ Expectativa Base</h4>
            <span class="value">{{ result.breakdown.baseLifespan }} anos</span>
            <p>Expectativa média da população</p>
          </div>
          
          <div class="breakdown-card">
            <h4>👤 Análise do Nome</h4>
            <span class="value">{{ formatAdjustment(result.breakdown.nameAnalysis.estimatedAge - result.breakdown.baseLifespan) }}</span>
            <p>Baseado em estatísticas do seu nome</p>
          </div>
          
          <div class="breakdown-card">
            <h4>📸 Análise Biométrica</h4>
            <span class="value">{{ formatAdjustment(result.breakdown.biometricAnalysis.estimatedAge || 0) }}</span>
            <p>Análise das suas fotos</p>
          </div>
          
          <div class="breakdown-card">
            <h4>🏥 Fatores Médicos</h4>
            <span class="value">{{ formatAdjustment(result.breakdown.medicalFactor) }}</span>
            <p>Histórico médico e familiar</p>
          </div>
          
          <div class="breakdown-card">
            <h4>🌱 Estilo de Vida</h4>
            <span class="value">{{ formatAdjustment(result.breakdown.lifestyleFactor) }}</span>
            <p>Hábitos e comportamentos</p>
          </div>
        </div>
      </div>

      <!-- Risk Factors -->
      <div v-if="result.riskFactors.length > 0" class="risk-factors-section">
        <h3>Principais Fatores de Risco</h3>
        <div class="risk-factors">
          <div 
            v-for="factor in result.riskFactors" 
            :key="factor.factor"
            :class="['risk-factor', factor.impact]"
          >
            <div class="risk-header">
              <h4>{{ factor.factor }}</h4>
              <span class="impact-badge">{{ getImpactLabel(factor.impact) }}</span>
            </div>
            <p>{{ factor.description }}</p>
            <div class="years-impact">
              Impacto: {{ Math.abs(factor.yearsImpact) }} anos
            </div>
          </div>
        </div>
      </div>

      <!-- Recommendations -->
      <div v-if="result.recommendations.length > 0" class="recommendations-section">
        <h3>Recomendações para Aumentar sua Longevidade</h3>
        <div class="recommendations">
          <div 
            v-for="recommendation in result.recommendations" 
            :key="recommendation.title"
            :class="['recommendation', recommendation.priority]"
          >
            <div class="recommendation-header">
              <div class="category-icon">{{ getCategoryIcon(recommendation.category) }}</div>
              <div class="recommendation-content">
                <h4>{{ recommendation.title }}</h4>
                <span class="priority-badge">{{ getPriorityLabel(recommendation.priority) }}</span>
              </div>
              <div class="potential-gain">
                +{{ recommendation.potentialYearsGained }} anos
              </div>
            </div>
            <p>{{ recommendation.description }}</p>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="action-section">
        <div class="action-info">
          <h4>Quer análises mais detalhadas?</h4>
          <p>Faça login para acessar histórico de análises e recomendações personalizadas</p>
        </div>
        
        <div class="action-buttons">
          <button @click="$emit('restart')" class="btn-secondary">
            🔄 Nova Análise
          </button>
          
          <button @click="goToLogin" class="btn-primary">
            🔐 Fazer Login
          </button>
          
          <button @click="shareResults" class="btn-accent">
            📤 Compartilhar
          </button>
        </div>
      </div>
    </div>

    <div v-else class="error-state">
      <div class="error-icon">❌</div>
      <h3>Erro na Análise</h3>
      <p>Não foi possível processar sua análise. Tente novamente.</p>
      <button @click="$emit('restart')" class="btn-primary">
        Tentar Novamente
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

interface AnalysisResult {
  estimatedLifespan: number
  currentAge: number
  yearsRemaining: number
  confidence: number
  riskFactors: Array<{
    factor: string
    impact: 'low' | 'moderate' | 'high'
    description: string
    yearsImpact: number
  }>
  recommendations: Array<{
    category: 'lifestyle' | 'medical' | 'preventive'
    title: string
    description: string
    priority: 'low' | 'medium' | 'high'
    potentialYearsGained: number
  }>
  breakdown: {
    baseLifespan: number
    nameAnalysis: {
      estimatedAge: number
      confidence: number
      source: string
    }
    biometricAnalysis: {
      estimatedAge?: number
      confidence: number
      factors: string[]
    }
    medicalFactor: number
    familyFactor: number
    lifestyleFactor: number
  }
  timestamp: Date
}

const props = defineProps<{
  result: AnalysisResult | null
  loading: boolean
}>()

const emit = defineEmits<{
  'restart': []
}>()

const router = useRouter()

// Methods
const formatAdjustment = (value: number): string => {
  if (value === 0) return '±0'
  return value > 0 ? `+${value.toFixed(1)}` : `${value.toFixed(1)}`
}

const getImpactLabel = (impact: string): string => {
  const labels = {
    low: 'Baixo',
    moderate: 'Moderado',
    high: 'Alto'
  }
  return labels[impact as keyof typeof labels] || impact
}

const getPriorityLabel = (priority: string): string => {
  const labels = {
    low: 'Baixa Prioridade',
    medium: 'Média Prioridade',
    high: 'Alta Prioridade'
  }
  return labels[priority as keyof typeof labels] || priority
}

const getCategoryIcon = (category: string): string => {
  const icons = {
    lifestyle: '🌱',
    medical: '🏥',
    preventive: '🛡️'
  }
  return icons[category as keyof typeof icons] || '📋'
}

const goToLogin = () => {
  router.push('/login')
}

const shareResults = () => {
  if (!props.result) return
  
  const text = `Acabei de descobrir minha expectativa de vida: ${props.result.estimatedLifespan} anos! 🧠✨\n\nDescubra a sua em: ${window.location.origin}`
  
  if (navigator.share) {
    navigator.share({
      title: 'Minha Expectativa de Vida',
      text,
      url: window.location.origin
    })
  } else {
    navigator.clipboard.writeText(text).then(() => {
      alert('Resultado copiado para a área de transferência!')
    })
  }
}
</script>

<style scoped>
.analysis-results {
  padding: 2rem;
  max-width: 900px;
  margin: 0 auto;
}

.loading-state, .error-state {
  text-align: center;
  padding: 4rem 2rem;
}

.loading-animation {
  margin-bottom: 2rem;
}

.ai-brain {
  width: 80px;
  height: 80px;
  border: 4px solid var(--accent-color);
  border-radius: 50%;
  border-top-color: transparent;
  animation: spin 1s linear infinite;
  margin: 0 auto;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.error-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.results-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.main-result {
  text-align: center;
}

.result-card {
  background: linear-gradient(135deg, rgba(233, 69, 96, 0.1), rgba(243, 156, 18, 0.1));
  border: 2px solid rgba(233, 69, 96, 0.3);
  border-radius: 20px;
  padding: 3rem;
  position: relative;
  overflow: hidden;
}

.result-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, transparent, rgba(255,255,255,0.05), transparent);
  animation: shimmer 3s ease-in-out infinite;
}

@keyframes shimmer {
  0%, 100% { transform: translateX(-100%); }
  50% { transform: translateX(100%); }
}

.result-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.result-content h2 {
  color: var(--text-primary);
  font-size: 1.8rem;
  margin-bottom: 1rem;
}

.lifespan-display {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.years {
  font-size: 4rem;
  font-weight: 800;
  background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.label {
  font-size: 1.5rem;
  color: var(--text-secondary);
}

.remaining-years {
  color: var(--text-secondary);
  font-size: 1.1rem;
  margin-bottom: 1rem;
}

.confidence-badge {
  display: inline-block;
  background: rgba(0, 210, 211, 0.2);
  color: var(--accent-color);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
}

.breakdown-section h3,
.risk-factors-section h3,
.recommendations-section h3 {
  color: var(--text-primary);
  font-size: 1.5rem;
  margin-bottom: 1rem;
  text-align: center;
}

.breakdown-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.breakdown-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
}

.breakdown-card h4 {
  color: var(--text-primary);
  font-size: 1rem;
  margin-bottom: 0.5rem;
}

.breakdown-card .value {
  display: block;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--accent-color);
  margin-bottom: 0.5rem;
}

.breakdown-card p {
  color: var(--text-secondary);
  font-size: 0.85rem;
}

.risk-factors, .recommendations {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.risk-factor, .recommendation {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 1.5rem;
}

.risk-factor.high {
  border-color: rgba(233, 69, 96, 0.5);
  background: rgba(233, 69, 96, 0.05);
}

.risk-factor.moderate {
  border-color: rgba(243, 156, 18, 0.5);
  background: rgba(243, 156, 18, 0.05);
}

.risk-factor.low {
  border-color: rgba(0, 210, 211, 0.5);
  background: rgba(0, 210, 211, 0.05);
}

.risk-header, .recommendation-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.recommendation-header {
  align-items: flex-start;
  gap: 1rem;
}

.category-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
}

.recommendation-content {
  flex: 1;
}

.risk-header h4, .recommendation-content h4 {
  color: var(--text-primary);
  font-size: 1.1rem;
  margin: 0;
}

.impact-badge, .priority-badge {
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  font-weight: 600;
}

.impact-badge {
  background: rgba(233, 69, 96, 0.2);
  color: var(--primary-color);
}

.priority-badge {
  background: rgba(0, 210, 211, 0.2);
  color: var(--accent-color);
}

.potential-gain {
  font-weight: 700;
  color: var(--accent-color);
  font-size: 0.9rem;
  white-space: nowrap;
}

.years-impact {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-top: 0.5rem;
  font-weight: 600;
}

.risk-factor p, .recommendation p {
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.4;
  margin: 0;
}

.action-section {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
}

.action-info h4 {
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.action-info p {
  color: var(--text-secondary);
  margin-bottom: 1.5rem;
}

.action-buttons {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn-secondary, .btn-primary, .btn-accent {
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.1);
  color: var(--text-secondary);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.btn-accent {
  background: linear-gradient(45deg, var(--accent-color), #00a8a9);
  color: white;
}

.btn-secondary:hover, .btn-primary:hover, .btn-accent:hover {
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .analysis-results {
    padding: 1rem;
  }
  
  .result-card {
    padding: 2rem;
  }
  
  .years {
    font-size: 3rem;
  }
  
  .breakdown-cards {
    grid-template-columns: 1fr;
  }
  
  .recommendation-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
  
  .action-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .btn-secondary, .btn-primary, .btn-accent {
    width: 100%;
    max-width: 250px;
    justify-content: center;
  }
}
</style>