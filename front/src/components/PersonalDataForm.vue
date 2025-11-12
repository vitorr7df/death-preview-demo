<template>
  <div class="personal-data-form">
    <div class="form-header">
      <h2>Dados Pessoais</h2>
      <p>Precisamos de algumas informações básicas para a análise</p>
    </div>

    <form @submit.prevent="handleSubmit" class="data-form">
      <div class="form-group">
        <label for="fullName">Nome Completo *</label>
        <input
          id="fullName"
          v-model="formData.fullName"
          type="text"
          placeholder="Seu nome completo"
          required
          class="form-input"
        >
        <small class="form-hint">
          Usado para análise de expectativa de vida via API Agify
        </small>
      </div>

      <div class="form-group">
        <label for="age">Idade (opcional)</label>
        <input
          id="age"
          v-model.number="formData.age"
          type="number"
          min="18"
          max="120"
          placeholder="Sua idade atual"
          class="form-input"
        >
        <small class="form-hint">
          Se não informar, estimaremos pela análise biométrica
        </small>
      </div>

      <div class="info-cards">
        <div class="info-card">
          <div class="info-icon">🧠</div>
          <h4>Análise de Nome</h4>
          <p>Nossa IA usa estatísticas globais para estimar expectativa de vida baseada no seu nome</p>
        </div>
        
        <div class="info-card">
          <div class="info-icon">🔒</div>
          <h4>Privacidade</h4>
          <p>Seus dados são processados localmente e não são armazenados permanentemente</p>
        </div>
      </div>

      <div class="form-actions">
        <button 
          type="button" 
          @click="$emit('previous-step')"
          class="btn-secondary back-btn"
        >
          ← Voltar
        </button>
        
        <button 
          type="submit"
          :disabled="!isFormValid"
          class="btn-primary next-btn"
        >
          Continuar →
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { reactive, computed } from 'vue'

interface PersonalData {
  fullName: string
  age: number | null
}

const props = defineProps<{
  modelValue: PersonalData
}>()

const emit = defineEmits<{
  'update:modelValue': [value: PersonalData]
  'next-step': []
  'previous-step': []
}>()

const formData = reactive({ ...props.modelValue })

const isFormValid = computed(() => {
  return formData.fullName.trim().length >= 2
})

const handleSubmit = () => {
  if (isFormValid.value) {
    emit('update:modelValue', { ...formData })
    emit('next-step')
  }
}

// Watch for external changes
const updateFormData = () => {
  Object.assign(formData, props.modelValue)
}

// Update parent when form data changes
const updateParent = () => {
  emit('update:modelValue', { ...formData })
}

// Setup watchers
import { watch } from 'vue'

watch(() => props.modelValue, updateFormData, { deep: true })
watch(formData, updateParent, { deep: true })
</script>

<style scoped>
.personal-data-form {
  padding: 2rem;
  max-width: 600px;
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

.data-form {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 2rem;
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

.form-input {
  width: 100%;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  padding: 1rem;
  color: var(--text-primary);
  font-size: 1rem;
  transition: all 0.3s ease;
}

.form-input:focus {
  outline: none;
  border-color: var(--accent-color);
  box-shadow: 0 0 0 2px rgba(0, 210, 211, 0.2);
}

.form-input::placeholder {
  color: var(--text-secondary);
}

.form-hint {
  display: block;
  color: var(--text-secondary);
  font-size: 0.85rem;
  margin-top: 0.25rem;
  font-style: italic;
}

.info-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  margin: 2rem 0;
}

.info-card {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 1.5rem;
  text-align: center;
}

.info-icon {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.info-card h4 {
  color: var(--text-primary);
  margin-bottom: 0.5rem;
  font-size: 1rem;
}

.info-card p {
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

.back-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.next-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;
  padding: 0.8rem 1.5rem;
}

.next-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .personal-data-form {
    padding: 1rem;
  }
  
  .data-form {
    padding: 1.5rem;
  }
  
  .info-cards {
    grid-template-columns: 1fr;
  }
  
  .form-actions {
    flex-direction: column;
    gap: 1rem;
  }
  
  .back-btn, .next-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>