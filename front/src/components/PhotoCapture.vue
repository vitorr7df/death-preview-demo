<template>
  <div class="photo-capture">
    <div class="capture-header">
      <h2>Análise Biométrica</h2>
      <p>Tire 3 fotos em ângulos diferentes para nossa IA analisar</p>
    </div>

    <div class="photo-instructions">
      <div class="instruction-cards">
        <div class="instruction-card">
          <div class="angle-icon front">📷</div>
          <h4>Foto Frontal</h4>
          <p>Olhe diretamente para a câmera</p>
        </div>
        <div class="instruction-card">
          <div class="angle-icon left">📱</div>
          <h4>Perfil Esquerdo</h4>
          <p>Vire o rosto 45° para a esquerda</p>
        </div>
        <div class="instruction-card">
          <div class="angle-icon right">📸</div>
          <h4>Perfil Direito</h4>
          <p>Vire o rosto 45° para a direita</p>
        </div>
      </div>
    </div>

    <div class="capture-area">
      <!-- Camera Preview -->
      <div v-if="showCamera" class="camera-container">
        <video ref="videoRef" autoplay playsinline class="camera-video"></video>
        <canvas ref="canvasRef" style="display: none;"></canvas>
        
        <div class="camera-overlay">
          <div class="face-guide"></div>
          <div class="current-instruction">
            <h3>{{ currentAngleInstruction }}</h3>
            <p>{{ currentAngleDescription }}</p>
          </div>
        </div>

        <div class="camera-controls">
          <button @click="capturePhoto" class="capture-btn" :disabled="!canCapture">
            <span class="capture-icon">📸</span>
            Capturar Foto {{ capturedPhotos.length + 1 }}
          </button>
          <button @click="stopCamera" class="cancel-btn">Cancelar</button>
        </div>
      </div>

      <!-- Photo Upload Alternative -->
      <div v-else class="upload-container">
        <input 
          ref="fileInputRef" 
          type="file" 
          accept="image/*" 
          multiple 
          @change="handleFileUpload"
          style="display: none;"
        >
        
        <div class="upload-options">
          <button @click="startCamera" class="primary-option">
            <div class="option-icon">📷</div>
            <h3>Usar Câmera</h3>
            <p>Recomendado para melhor qualidade</p>
          </button>
          
          <button @click="openFileSelector" class="secondary-option">
            <div class="option-icon">📁</div>
            <h3>Enviar Fotos</h3>
            <p>Selecione 3 fotos salvas</p>
          </button>
        </div>
      </div>
    </div>

    <!-- Captured Photos Preview -->
    <div v-if="capturedPhotos.length > 0" class="photos-preview">
      <h3>Fotos Capturadas ({{ capturedPhotos.length }}/3)</h3>
      <div class="photos-grid">
        <div 
          v-for="(photo, index) in capturedPhotos" 
          :key="index"
          class="photo-item"
        >
          <img :src="photo.url" :alt="'Foto ' + (index + 1)" />
          <div class="photo-label">{{ angleLabels[index] }}</div>
          <button @click="removePhoto(index)" class="remove-photo">✕</button>
        </div>
        
        <!-- Empty slots -->
        <div 
          v-for="i in (3 - capturedPhotos.length)" 
          :key="'empty-' + i"
          class="photo-item empty"
        >
          <div class="empty-placeholder">
            <span>📷</span>
            <p>{{ angleLabels[capturedPhotos.length + i - 1] }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="action-buttons">
      <button 
        @click="$emit('next-step')"
        :disabled="capturedPhotos.length < 3"
        class="btn-primary next-btn"
      >
        Continuar Análise
        <span class="btn-arrow">→</span>
      </button>
      
      <p v-if="capturedPhotos.length < 3" class="requirement-text">
        * São necessárias 3 fotos para continuar
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const emit = defineEmits<{
  'photos-captured': [photos: File[]]
  'next-step': []
}>()

// Refs
const videoRef = ref<HTMLVideoElement>()
const canvasRef = ref<HTMLCanvasElement>()
const fileInputRef = ref<HTMLInputElement>()

// State
const showCamera = ref(false)
const canCapture = ref(false)
const stream = ref<MediaStream | null>(null)
const capturedPhotos = ref<{ file: File; url: string }[]>([])

// Constants
const angleLabels = ['Frontal', 'Perfil Esquerdo', 'Perfil Direito']
const angleInstructions = [
  { title: 'Foto Frontal', description: 'Olhe diretamente para a câmera com expressão neutra' },
  { title: 'Perfil Esquerdo', description: 'Vire o rosto 45° para a esquerda' },
  { title: 'Perfil Direito', description: 'Vire o rosto 45° para a direita' }
]

// Computed
const currentAngleInstruction = ref(angleInstructions[0].title)
const currentAngleDescription = ref(angleInstructions[0].description)

// Methods
const startCamera = async () => {
  try {
    stream.value = await navigator.mediaDevices.getUserMedia({ 
      video: { 
        width: { ideal: 640 },
        height: { ideal: 480 },
        facingMode: 'user'
      } 
    })
    
    if (videoRef.value) {
      videoRef.value.srcObject = stream.value
      videoRef.value.onloadedmetadata = () => {
        canCapture.value = true
      }
    }
    
    showCamera.value = true
    updateCurrentInstruction()
  } catch (error) {
    console.error('Erro ao acessar câmera:', error)
    alert('Erro ao acessar a câmera. Verifique as permissões.')
  }
}

const stopCamera = () => {
  if (stream.value) {
    stream.value.getTracks().forEach(track => track.stop())
    stream.value = null
  }
  showCamera.value = false
  canCapture.value = false
}

const capturePhoto = () => {
  if (!videoRef.value || !canvasRef.value) return

  const video = videoRef.value
  const canvas = canvasRef.value
  const ctx = canvas.getContext('2d')

  if (!ctx) return

  canvas.width = video.videoWidth
  canvas.height = video.videoHeight
  
  ctx.drawImage(video, 0, 0)
  
  canvas.toBlob((blob) => {
    if (blob) {
      const file = new File([blob], `photo_${capturedPhotos.value.length + 1}.jpg`, { type: 'image/jpeg' })
      const url = URL.createObjectURL(blob)
      
      capturedPhotos.value.push({ file, url })
      
      if (capturedPhotos.value.length === 3) {
        stopCamera()
        emitPhotos()
      } else {
        updateCurrentInstruction()
      }
    }
  }, 'image/jpeg', 0.8)
}

const handleFileUpload = (event: Event) => {
  console.log('🔍 PhotoCapture - handleFileUpload iniciado')
  
  const target = event.target as HTMLInputElement
  const files = target.files
  
  if (!files) {
    console.log('❌ Nenhum arquivo selecionado')
    return
  }

  console.log(`📁 ${files.length} arquivo(s) selecionado(s)`)

  // Limitar a 3 fotos
  const selectedFiles = Array.from(files).slice(0, 3)
  
  capturedPhotos.value = []
  
  try {
    selectedFiles.forEach((file, index) => {
      console.log(`📷 Processando arquivo ${index + 1}: ${file.name} (${file.size} bytes)`)
      const url = URL.createObjectURL(file)
      capturedPhotos.value.push({ file, url })
    })
    
    console.log(`✅ ${capturedPhotos.value.length} fotos processadas`)
    
    if (capturedPhotos.value.length === 3) {
      console.log('🚀 Emitindo fotos...')
      emitPhotos()
    }
  } catch (error) {
    console.error('❌ Erro ao processar fotos:', error)
  }
}

const openFileSelector = () => {
  fileInputRef.value?.click()
}

const removePhoto = (index: number) => {
  URL.revokeObjectURL(capturedPhotos.value[index].url)
  capturedPhotos.value.splice(index, 1)
  updateCurrentInstruction()
}

const updateCurrentInstruction = () => {
  const currentIndex = capturedPhotos.value.length
  if (currentIndex < angleInstructions.length) {
    currentAngleInstruction.value = angleInstructions[currentIndex].title
    currentAngleDescription.value = angleInstructions[currentIndex].description
  }
}

const emitPhotos = () => {
  console.log('🔍 PhotoCapture - emitPhotos iniciado')
  
  try {
    const files = capturedPhotos.value.map(photo => photo.file)
    console.log(`📤 Emitindo ${files.length} arquivos:`, files.map(f => f.name))
    
    emit('photos-captured', files)
    console.log('✅ Evento photos-captured emitido')
  } catch (error) {
    console.error('❌ Erro ao emitir fotos:', error)
  }
}

// Cleanup
onUnmounted(() => {
  stopCamera()
  capturedPhotos.value.forEach(photo => {
    URL.revokeObjectURL(photo.url)
  })
})
</script>

<style scoped>
.photo-capture {
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

.capture-header {
  text-align: center;
  margin-bottom: 2rem;
}

.capture-header h2 {
  color: var(--text-primary);
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.capture-header p {
  color: var(--text-secondary);
  font-size: 1.1rem;
}

.photo-instructions {
  margin-bottom: 2rem;
}

.instruction-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.instruction-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 1.5rem;
  text-align: center;
  transition: transform 0.3s ease;
}

.instruction-card:hover {
  transform: translateY(-2px);
}

.angle-icon {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.instruction-card h4 {
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.instruction-card p {
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.capture-area {
  margin-bottom: 2rem;
}

.camera-container {
  position: relative;
  background: var(--bg-secondary);
  border-radius: 12px;
  overflow: hidden;
}

.camera-video {
  width: 100%;
  height: 400px;
  object-fit: cover;
}

.camera-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 2rem;
  background: linear-gradient(transparent 30%, rgba(0,0,0,0.3) 70%);
}

.face-guide {
  width: 200px;
  height: 200px;
  border: 3px solid var(--accent-color);
  border-radius: 50%;
  opacity: 0.7;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 0.7; }
  50% { transform: scale(1.05); opacity: 0.9; }
}

.current-instruction {
  text-align: center;
  background: rgba(0, 0, 0, 0.7);
  padding: 1rem;
  border-radius: 8px;
}

.current-instruction h3 {
  color: var(--accent-color);
  margin-bottom: 0.5rem;
}

.current-instruction p {
  color: white;
  font-size: 0.9rem;
}

.camera-controls {
  position: absolute;
  bottom: 1rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 1rem;
}

.capture-btn {
  background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: transform 0.2s ease;
}

.capture-btn:hover:not(:disabled) {
  transform: scale(1.05);
}

.capture-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.cancel-btn {
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 1rem 1.5rem;
  border-radius: 50px;
  cursor: pointer;
}

.upload-container {
  background: rgba(255, 255, 255, 0.02);
  border: 2px dashed rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  padding: 3rem;
  text-align: center;
}

.upload-options {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  max-width: 600px;
  margin: 0 auto;
}

.primary-option, .secondary-option {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  color: inherit;
}

.primary-option:hover, .secondary-option:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

.option-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.primary-option h3, .secondary-option h3 {
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.primary-option p, .secondary-option p {
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.photos-preview {
  margin-bottom: 2rem;
}

.photos-preview h3 {
  color: var(--text-primary);
  margin-bottom: 1rem;
  text-align: center;
}

.photos-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.photo-item {
  position: relative;
  aspect-ratio: 1;
  border-radius: 8px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.photo-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.photo-label {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 0.5rem;
  font-size: 0.8rem;
  text-align: center;
}

.remove-photo {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background: rgba(233, 69, 96, 0.9);
  color: white;
  border: none;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 0.8rem;
}

.photo-item.empty {
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px dashed rgba(255, 255, 255, 0.3);
  background: transparent;
}

.empty-placeholder {
  text-align: center;
  color: var(--text-secondary);
}

.empty-placeholder span {
  font-size: 2rem;
  display: block;
  margin-bottom: 0.5rem;
}

.empty-placeholder p {
  font-size: 0.8rem;
}

.action-buttons {
  text-align: center;
}

.next-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.1rem;
  padding: 1rem 2rem;
}

.next-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-arrow {
  transition: transform 0.2s ease;
}

.next-btn:hover:not(:disabled) .btn-arrow {
  transform: translateX(3px);
}

.requirement-text {
  color: var(--text-secondary);
  font-size: 0.9rem;
  margin-top: 1rem;
  font-style: italic;
}

@media (max-width: 768px) {
  .photo-capture {
    padding: 1rem;
  }
  
  .instruction-cards {
    grid-template-columns: 1fr;
  }
  
  .camera-video {
    height: 300px;
  }
  
  .upload-options {
    grid-template-columns: 1fr;
  }
  
  .photos-grid {
    grid-template-columns: 1fr;
    max-width: 300px;
    margin: 0 auto;
  }
}
</style>