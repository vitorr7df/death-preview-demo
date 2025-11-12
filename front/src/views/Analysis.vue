<template>
  <div class="analysis-page">
    <!-- Progress Steps -->
    <div class="progress-container">
      <div class="progress-steps">
        <div class="step" :class="{ active: currentStep >= 1, completed: currentStep > 1 }">
          <div class="step-circle">1</div>
          <span>Fotos</span>
        </div>
        <div class="step" :class="{ active: currentStep >= 2, completed: currentStep > 2 }">
          <div class="step-circle">2</div>
          <span>Dados Pessoais</span>
        </div>
        <div class="step" :class="{ active: currentStep >= 3, completed: currentStep > 3 }">
          <div class="step-circle">3</div>
          <span>Histórico</span>
        </div>
        <div class="step" :class="{ active: currentStep >= 4 }">
          <div class="step-circle">4</div>
          <span>Resultado</span>
        </div>
      </div>
    </div>

    <!-- Step 1: Photo Capture -->
    <div v-if="currentStep === 1" class="step-content">
      <PhotoCapture 
        @photos-captured="handlePhotos"
        @next-step="nextStep"
      />
    </div>

    <!-- Step 2: Personal Data -->
    <div v-if="currentStep === 2" class="step-content">
      <PersonalDataForm 
        v-model="personalData"
        @update:modelValue="handlePersonalDataUpdate"
        @next-step="nextStep"
        @previous-step="previousStep"
      />
    </div>

    <!-- Step 3: Medical History -->
    <div v-if="currentStep === 3" class="step-content">
      <MedicalHistoryForm 
        v-model="medicalData"
        @next-step="processAnalysis"
        @previous-step="previousStep"
      />
    </div>

    <!-- Step 4: Results -->
    <div v-if="currentStep === 4" class="step-content">
      <AnalysisResults 
        :result="analysisResult"
        :loading="isAnalyzing"
        @restart="restartAnalysis"
      />
    </div>

    <!-- Loading Overlay -->
    <div v-if="isAnalyzing" class="loading-overlay">
      <div class="ai-processing">
        <div class="processing-animation">
          <div class="brain-scan"></div>
        </div>
        <h3>IA Processando sua Análise</h3>
        <p>{{ processingMessage }}</p>
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: processingProgress + '%' }"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import PhotoCapture from '@/components/PhotoCapture.vue'
import PersonalDataForm from '@/components/PersonalDataForm.vue'
import MedicalHistoryForm from '@/components/MedicalHistoryForm.vue'
import AnalysisResults from '@/components/AnalysisResults.vue'
import { analysisService } from '@/services/analysisService'

const router = useRouter()

// State
const currentStep = ref(1)
const isAnalyzing = ref(false)
const processingProgress = ref(0)
const processingMessage = ref('Inicializando análise...')

// Data
const photos = ref<File[]>([])
const personalData = reactive({
  fullName: '',
  age: null
})

// Watch personalData changes
watch(personalData, (newData) => {
  // Dados atualizados
}, { deep: true })

const medicalData = reactive({
  medicalHistory: {
    chronicDiseases: [],
    allergies: [],
    medications: [],
    surgeries: [],
    lastCheckup: null
  },
  familyHistory: {
    parentsLifespan: {
      mother: null,
      father: null
    },
    grandparentsLifespan: {
      maternalGrandmother: null,
      maternalGrandfather: null,
      paternalGrandmother: null,
      paternalGrandfather: null
    },
    familyDiseases: []
  },
  lifestyle: {
    smoking: 'never',
    alcohol: 'rarely',
    exercise: 'moderate',
    diet: 'average',
    stress: 'moderate',
    sleep: 8
  }
})

const analysisResult = ref(null)

// Methods
const nextStep = () => {
  if (currentStep.value < 4) {
    currentStep.value++
  }
}

const previousStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--
  }
}

const handlePhotos = (capturedPhotos: File[]) => {
  console.log('🔍 Analysis.vue - handlePhotos recebido:', {
    count: capturedPhotos.length,
    files: capturedPhotos.map(f => ({ name: f.name, size: f.size }))
  })
  
  photos.value = capturedPhotos
  console.log('✅ Fotos armazenadas no Analysis.vue')
}

const handlePersonalDataUpdate = (newData: any) => {
  Object.assign(personalData, newData)
}

const processAnalysis = async () => {
  isAnalyzing.value = true
  currentStep.value = 4
  
  try {
    await simulateAIProcessing()
    
    const analysisData = {
      fullName: personalData.fullName,
      medicalHistory: medicalData.medicalHistory,
      familyHistory: medicalData.familyHistory,
      lifestyle: medicalData.lifestyle,
      photos: photos.value
    }

    const result = await analysisService.performCompleteAnalysis(analysisData)
    analysisResult.value = result
    
    // Marcar que fez primeira análise
    localStorage.setItem('hasFirstAnalysis', 'true')
    
  } catch (error) {
    console.error('Erro na análise:', error)
    // TODO: Mostrar erro para usuário
  } finally {
    isAnalyzing.value = false
  }
}

const simulateAIProcessing = async () => {
  const messages = [
    'Analisando fotos com IA...',
    'Processando análise biométrica...',
    'Consultando API Agify...',
    'Calculando fatores de risco...',
    'Gerando recomendações...',
    'Finalizando análise...'
  ]
  
  for (let i = 0; i < messages.length; i++) {
    processingMessage.value = messages[i]
    processingProgress.value = ((i + 1) / messages.length) * 100
    
    await new Promise(resolve => setTimeout(resolve, 1500))
  }
}

const restartAnalysis = () => {
  currentStep.value = 1
  photos.value = []
  personalData.fullName = ''
  personalData.age = null
  analysisResult.value = null
  
  // Reset medical data
  Object.assign(medicalData, {
    medicalHistory: {
      chronicDiseases: [],
      allergies: [],
      medications: [],
      surgeries: [],
      lastCheckup: null
    },
    familyHistory: {
      parentsLifespan: { mother: null, father: null },
      grandparentsLifespan: {
        maternalGrandmother: null,
        maternalGrandfather: null,
        paternalGrandmother: null,
        paternalGrandfather: null
      },
      familyDiseases: []
    },
    lifestyle: {
      smoking: 'never',
      alcohol: 'rarely',
      exercise: 'moderate',
      diet: 'average',
      stress: 'moderate',
      sleep: 8
    }
  })
}

// Check authentication and analysis status
onMounted(async () => {
  // Import authService dinamicamente para evitar problemas de inicialização
  const { authService } = await import('@/services/authService')
  
  const hasFirstAnalysis = localStorage.getItem('hasFirstAnalysis') === 'true'
  const isAuthenticated = authService.isAuthenticated()
  
  // Se já fez primeira análise mas não está logado, redirecionar para login
  if (hasFirstAnalysis && !isAuthenticated) {
    router.push('/login')
    return
  }
  
  // Se está logado e já fez primeira análise, pode fazer análise rápida
  // Se não está logado e não fez primeira análise, pode fazer análise completa
  // Ambos os casos permanecem na página de análise
})
</script>

<style scoped>
.analysis-page {
  min-height: 100vh;
  padding: 2rem;
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
}

.progress-container {
  max-width: 800px;
  margin: 0 auto 3rem;
}

.progress-steps {
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  margin-bottom: 2rem;
}

.progress-steps::before {
  content: '';
  position: absolute;
  top: 20px;
  left: 0;
  right: 0;
  height: 2px;
  background: rgba(255, 255, 255, 0.2);
  z-index: 1;
}

.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  position: relative;
  z-index: 2;
}

.step-circle {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  transition: all 0.3s ease;
}

.step.active .step-circle {
  background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
  border-color: var(--primary-color);
  color: white;
}

.step.completed .step-circle {
  background: var(--accent-color);
  border-color: var(--accent-color);
  color: var(--bg-primary);
}

.step span {
  font-size: 0.9rem;
  color: var(--text-secondary);
  transition: color 0.3s ease;
}

.step.active span {
  color: var(--text-primary);
  font-weight: 600;
}

.step-content {
  max-width: 600px;
  margin: 0 auto;
}

.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(15, 15, 35, 0.95);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.ai-processing {
  text-align: center;
  max-width: 400px;
  padding: 2rem;
}

.processing-animation {
  margin-bottom: 2rem;
}

.brain-scan {
  width: 100px;
  height: 100px;
  border: 3px solid var(--accent-color);
  border-radius: 50%;
  border-top-color: transparent;
  border-right-color: transparent;
  animation: brain-scan 2s linear infinite;
  margin: 0 auto;
  position: relative;
}

.brain-scan::before {
  content: '';
  position: absolute;
  top: 10px;
  left: 10px;
  right: 10px;
  bottom: 10px;
  border: 2px solid var(--primary-color);
  border-radius: 50%;
  border-bottom-color: transparent;
  border-left-color: transparent;
  animation: brain-scan 1.5s linear infinite reverse;
}

@keyframes brain-scan {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.ai-processing h3 {
  color: var(--text-primary);
  margin-bottom: 1rem;
  font-size: 1.5rem;
}

.ai-processing p {
  color: var(--text-secondary);
  margin-bottom: 2rem;
}

.progress-bar {
  width: 100%;
  height: 6px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(45deg, var(--primary-color), var(--accent-color));
  border-radius: 3px;
  transition: width 0.3s ease;
}

@media (max-width: 768px) {
  .analysis-page {
    padding: 1rem;
  }
  
  .progress-steps {
    flex-wrap: wrap;
    gap: 1rem;
  }
  
  .step-circle {
    width: 35px;
    height: 35px;
  }
  
  .step span {
    font-size: 0.8rem;
  }
}
</style>