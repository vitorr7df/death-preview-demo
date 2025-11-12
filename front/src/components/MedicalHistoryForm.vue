<template>
  <div class="medical-history-form">
    <div class="form-header">
      <h2>Histórico Médico e Estilo de Vida</h2>
      <p>Essas informações nos ajudam a fazer uma análise mais precisa</p>
    </div>

    <div class="form-sections">
      <!-- Seção: Histórico Médico Pessoal -->
      <div class="form-section">
        <h3>Histórico Médico Pessoal</h3>
        
        <div class="form-group">
          <label>Doenças Crônicas</label>
          <div class="checkbox-grid">
            <label v-for="disease in chronicDiseaseOptions" :key="disease" class="checkbox-item">
              <input 
                type="checkbox" 
                :value="disease"
                v-model="formData.medicalHistory.chronicDiseases"
              >
              <span>{{ disease }}</span>
            </label>
          </div>
        </div>

        <div class="form-group">
          <label for="lastCheckup">Último Check-up</label>
          <input
            id="lastCheckup"
            v-model="formData.medicalHistory.lastCheckup"
            type="date"
            class="form-input"
          >
        </div>
      </div>

      <!-- Seção: Histórico Familiar -->
      <div class="form-section">
        <h3>Histórico Familiar</h3>
        
        <div class="form-group">
          <label>Idade de Falecimento dos Pais</label>
          <div class="input-row">
            <div class="input-group">
              <label for="motherAge">Mãe</label>
              <input
                id="motherAge"
                v-model.number="formData.familyHistory.parentsLifespan.mother"
                type="number"
                min="1"
                max="120"
                placeholder="Idade"
                class="form-input"
              >
            </div>
            <div class="input-group">
              <label for="fatherAge">Pai</label>
              <input
                id="fatherAge"
                v-model.number="formData.familyHistory.parentsLifespan.father"
                type="number"
                min="1"
                max="120"
                placeholder="Idade"
                class="form-input"
              >
            </div>
          </div>
        </div>

        <div class="form-group">
          <label>Doenças Familiares</label>
          <div class="checkbox-grid">
            <label v-for="disease in familyDiseaseOptions" :key="disease" class="checkbox-item">
              <input 
                type="checkbox" 
                :value="disease"
                v-model="formData.familyHistory.familyDiseases"
              >
              <span>{{ disease }}</span>
            </label>
          </div>
        </div>
      </div>

      <!-- Seção: Estilo de Vida -->
      <div class="form-section">
        <h3>Estilo de Vida</h3>
        
        <div class="lifestyle-grid">
          <div class="form-group">
            <label for="smoking">Tabagismo</label>
            <select id="smoking" v-model="formData.lifestyle.smoking" class="form-select">
              <option value="never">Nunca fumei</option>
              <option value="former">Ex-fumante</option>
              <option value="current">Fumante</option>
            </select>
          </div>

          <div class="form-group">
            <label for="alcohol">Consumo de Álcool</label>
            <select id="alcohol" v-model="formData.lifestyle.alcohol" class="form-select">
              <option value="never">Nunca bebo</option>
              <option value="rarely">Raramente</option>
              <option value="moderate">Moderadamente</option>
              <option value="heavy">Frequentemente</option>
            </select>
          </div>

          <div class="form-group">
            <label for="exercise">Exercício Físico</label>
            <select id="exercise" v-model="formData.lifestyle.exercise" class="form-select">
              <option value="none">Sedentário</option>
              <option value="light">Leve (1-2x/semana)</option>
              <option value="moderate">Moderado (3-4x/semana)</option>
              <option value="intense">Intenso (5+x/semana)</option>
            </select>
          </div>

          <div class="form-group">
            <label for="diet">Qualidade da Dieta</label>
            <select id="diet" v-model="formData.lifestyle.diet" class="form-select">
              <option value="poor">Ruim</option>
              <option value="average">Média</option>
              <option value="good">Boa</option>
              <option value="excellent">Excelente</option>
            </select>
          </div>

          <div class="form-group">
            <label for="stress">Nível de Estresse</label>
            <select id="stress" v-model="formData.lifestyle.stress" class="form-select">
              <option value="low">Baixo</option>
              <option value="moderate">Moderado</option>
              <option value="high">Alto</option>
            </select>
          </div>

          <div class="form-group">
            <label for="sleep">Horas de Sono por Noite</label>
            <input
              id="sleep"
              v-model.number="formData.lifestyle.sleep"
              type="number"
              min="0"
              max="24"
              step="0.5"
              class="form-input"
            >
          </div>
        </div>
      </div>
    </div>

    <!-- Privacy Notice -->
    <div class="privacy-notice">
      <div class="notice-icon">🔒</div>
      <div class="notice-content">
        <h4>Privacidade dos Dados</h4>
        <p>Todas as informações são processadas localmente e usadas apenas para gerar sua análise personalizada. Não armazenamos dados médicos permanentemente.</p>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="form-actions">
      <button 
        type="button" 
        @click="$emit('previous-step')"
        class="btn-secondary back-btn"
      >
        ← Voltar
      </button>
      
      <button 
        type="button"
        @click="handleSubmit"
        class="btn-primary analyze-btn"
      >
        <span class="btn-icon">🧠</span>
        Iniciar Análise de IA
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'

interface MedicalData {
  medicalHistory: {
    chronicDiseases: string[]
    allergies: string[]
    medications: string[]
    surgeries: string[]
    lastCheckup: string | null
  }
  familyHistory: {
    parentsLifespan: {
      mother: number | null
      father: number | null
    }
    grandparentsLifespan: {
      maternalGrandmother: number | null
      maternalGrandfather: number | null
      paternalGrandmother: number | null
      paternalGrandfather: number | null
    }
    familyDiseases: string[]
  }
  lifestyle: {
    smoking: string
    alcohol: string
    exercise: string
    diet: string
    stress: string
    sleep: number
  }
}

const props = defineProps<{
  modelValue: MedicalData
}>()

const emit = defineEmits<{
  'update:modelValue': [value: MedicalData]
  'next-step': []
  'previous-step': []
}>()

// Form data
const formData = reactive({ ...props.modelValue })

// Options
const chronicDiseaseOptions = [
  'Diabetes',
  'Hipertensão',
  'Doença Cardíaca',
  'Câncer',
  'Asma',
  'Artrite',
  'Osteoporose',
  'Depressão',
  'Ansiedade',
  'Colesterol Alto'
]

const familyDiseaseOptions = [
  'Diabetes',
  'Hipertensão',
  'Doença Cardíaca',
  'Câncer',
  'Alzheimer',
  'Derrame (AVC)',
  'Osteoporose',
  'Doenças Mentais',
  'Doenças Renais',
  'Doenças Autoimunes'
]

// Methods
const handleSubmit = () => {
  emit('update:modelValue', { ...formData })
  emit('next-step')
}

// Watch for external changes and update parent
import { watch } from 'vue'

watch(() => props.modelValue, (newValue) => {
  Object.assign(formData, newValue)
}, { deep: true })

watch(formData, (newValue) => {
  emit('update:modelValue', { ...newValue })
}, { deep: true })
</script>

<style scoped>
.medical-history-form {
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

.form-header {
  text-align: center;
  margin-bottom: 2rem;
}

.form-header h2 {
  color: var(--text-primary);
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.form-header p {
  color: var(--text-secondary);
  font-size: 1.1rem;
}

.form-sections {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.form-section {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 2rem;
}

.form-section h3 {
  color: var(--text-primary);
  font-size: 1.3rem;
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid var(--accent-color);
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  color: var(--text-primary);
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.form-input, .form-select {
  width: 100%;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  padding: 0.8rem;
  color: var(--text-primary);
  font-size: 1rem;
  transition: all 0.3s ease;
}

.form-input:focus, .form-select:focus {
  outline: none;
  border-color: var(--accent-color);
  box-shadow: 0 0 0 2px rgba(0, 210, 211, 0.2);
}

.form-select option {
  background: var(--bg-secondary);
  color: var(--text-primary);
}

.checkbox-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.checkbox-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 4px;
  transition: background-color 0.2s ease;
}

.checkbox-item:hover {
  background: rgba(255, 255, 255, 0.05);
}

.checkbox-item input[type="checkbox"] {
  width: auto;
  margin: 0;
}

.checkbox-item span {
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.input-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.input-group label {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-secondary);
}

.lifestyle-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.privacy-notice {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  background: rgba(0, 210, 211, 0.1);
  border: 1px solid rgba(0, 210, 211, 0.3);
  border-radius: 8px;
  padding: 1.5rem;
  margin: 2rem 0;
}

.notice-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
}

.notice-content h4 {
  color: var(--accent-color);
  margin-bottom: 0.5rem;
  font-size: 1rem;
}

.notice-content p {
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.4;
}

.form-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.btn-secondary {
  background: transparent;
  color: var(--text-secondary);
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 0.8rem 1.5rem;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-primary);
}

.analyze-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.1rem;
  padding: 1rem 2rem;
  background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
  position: relative;
  overflow: hidden;
}

.analyze-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  animation: shine 2s ease-in-out infinite;
}

@keyframes shine {
  0% { left: -100%; }
  100% { left: 100%; }
}

.btn-icon {
  font-size: 1.2rem;
}

@media (max-width: 768px) {
  .medical-history-form {
    padding: 1rem;
  }
  
  .form-section {
    padding: 1.5rem;
  }
  
  .checkbox-grid {
    grid-template-columns: 1fr;
  }
  
  .input-row {
    grid-template-columns: 1fr;
  }
  
  .lifestyle-grid {
    grid-template-columns: 1fr;
  }
  
  .form-actions {
    flex-direction: column;
    gap: 1rem;
  }
  
  .back-btn, .analyze-btn {
    width: 100%;
    justify-content: center;
  }
  
  .privacy-notice {
    flex-direction: column;
    text-align: center;
  }
}
</style>