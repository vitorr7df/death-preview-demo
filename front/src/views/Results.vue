<template>
  <div class="results-page">
    <div class="results-container">
      <AnalysisResults 
        :result="analysisResult"
        :loading="false"
        @restart="goToAnalysis"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import AnalysisResults from '@/components/AnalysisResults.vue'

const router = useRouter()

const analysisResult = ref(null)

const goToAnalysis = () => {
  router.push('/analysis')
}

onMounted(() => {
  // TODO: Carregar resultado da análise (localStorage ou API)
  // Por enquanto, usar dados mockados
  const mockResult = {
    estimatedLifespan: 82,
    currentAge: 35,
    yearsRemaining: 47,
    confidence: 85,
    riskFactors: [
      {
        factor: 'Sedentarismo',
        impact: 'moderate',
        description: 'A falta de exercício regular aumenta o risco de doenças cardiovasculares',
        yearsImpact: -3
      }
    ],
    recommendations: [
      {
        category: 'lifestyle',
        title: 'Aumentar Atividade Física',
        description: 'Exercícios regulares podem adicionar anos significativos à sua vida',
        priority: 'high',
        potentialYearsGained: 4
      }
    ],
    breakdown: {
      baseLifespan: 76,
      nameAnalysis: {
        estimatedAge: 78,
        confidence: 65,
        source: 'agify'
      },
      biometricAnalysis: {
        estimatedAge: 32,
        confidence: 80,
        factors: ['skin_health', 'facial_symmetry']
      },
      medicalFactor: 2,
      familyFactor: 1,
      lifestyleFactor: -1
    },
    timestamp: new Date()
  }
  
  analysisResult.value = mockResult
})
</script>

<style scoped>
.results-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
}

.results-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
}

@media (max-width: 768px) {
  .results-container {
    padding: 1rem;
  }
}
</style>