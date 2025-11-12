<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-header">
        <div class="logo">
          <span class="logo-icon">🧠</span>
          <h1>Life Expectancy</h1>
        </div>
        <p>Faça login para acessar análises avançadas e histórico personalizado</p>
      </div>

      <div class="login-content">
        <div class="first-analysis-notice" v-if="showFirstAnalysisMessage">
          <div class="notice-icon">✨</div>
          <div class="notice-text">
            <h3>Primeira análise concluída!</h3>
            <p>Para fazer novas análises e acessar seu histórico, faça login com sua conta Google.</p>
          </div>
        </div>

        <div class="login-methods">
          <div v-if="errorMessage" class="error-message">
            {{ errorMessage }}
          </div>
          
          <!-- Botão oficial do Google -->
          <div id="google-signin-button" class="google-signin-button"></div>
        </div>

        <div class="login-benefits">
          <h3>Benefícios do Login</h3>
          <div class="benefits-grid">
            <div class="benefit-item">
              <div class="benefit-icon">📊</div>
              <h4>Histórico Completo</h4>
              <p>Acompanhe a evolução de suas análises ao longo do tempo</p>
            </div>
            <div class="benefit-item">
              <div class="benefit-icon">🎯</div>
              <h4>Recomendações Personalizadas</h4>
              <p>Receba sugestões específicas baseadas em seu perfil</p>
            </div>
            <div class="benefit-item">
              <div class="benefit-icon">⚡</div>
              <h4>Análises Rápidas</h4>
              <p>Análises futuras serão mais rápidas e precisas</p>
            </div>
            <div class="benefit-item">
              <div class="benefit-icon">🔒</div>
              <h4>Dados Seguros</h4>
              <p>Seus dados são protegidos com criptografia avançada</p>
            </div>
          </div>
        </div>

        <div class="privacy-section">
          <h4>🔐 Privacidade e Segurança</h4>
          <ul>
            <li>Não compartilhamos seus dados pessoais com terceiros</li>
            <li>Você pode excluir sua conta e dados a qualquer momento</li>
            <li>Utilizamos criptografia de ponta para proteger suas informações</li>
            <li>Login seguro via Google OAuth 2.0</li>
          </ul>
        </div>

        <div class="back-option">
          <button @click="goBack" class="btn-secondary">
            ← Voltar à Página Inicial
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { authService } from '../services/authService'

const router = useRouter()

// State
const isLoading = ref(false)
const showFirstAnalysisMessage = ref(false)
const errorMessage = ref('')

// Methods (removido loginWithGoogle - agora usa botão oficial do Google)

const goBack = () => {
  router.push('/')
}

// Event listeners para Google Auth
const handleGoogleAuthSuccess = (event: CustomEvent) => {
  console.log('Login realizado com sucesso:', event.detail)
  router.push('/analysis')
}

const handleGoogleAuthError = (event: CustomEvent) => {
  console.error('Erro no login:', event.detail)
  errorMessage.value = 'Erro ao fazer login com Google. Tente novamente.'
  isLoading.value = false
}

onMounted(async () => {
  // Check if user came from first analysis
  const hasFirstAnalysis = localStorage.getItem('hasFirstAnalysis') === 'true'
  showFirstAnalysisMessage.value = hasFirstAnalysis

  // Check if already authenticated
  if (authService.isAuthenticated()) {
    router.push('/analysis')
    return
  }

  // Initialize Google Auth and render button
  try {
    await authService.initializeGoogleAuth()
    // Renderizar o botão oficial do Google
    authService.renderGoogleButton('google-signin-button')
  } catch (error) {
    console.error('Erro ao inicializar Google Auth:', error)
    errorMessage.value = 'Erro ao carregar login com Google. Recarregue a página.'
  }

  // Add event listeners
  window.addEventListener('google-auth-success', handleGoogleAuthSuccess as EventListener)
  window.addEventListener('google-auth-error', handleGoogleAuthError as EventListener)
})

onUnmounted(() => {
  // Remove event listeners
  window.removeEventListener('google-auth-success', handleGoogleAuthSuccess as EventListener)
  window.removeEventListener('google-auth-error', handleGoogleAuthError as EventListener)
})
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
}

.login-container {
  max-width: 500px;
  width: 100%;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 3rem;
  text-align: center;
}

.login-header {
  margin-bottom: 2rem;
}

.logo {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.logo-icon {
  font-size: 3rem;
}

.logo h1 {
  color: var(--text-primary);
  font-size: 2rem;
  margin: 0;
  background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.login-header p {
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.5;
}

.first-analysis-notice {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: rgba(0, 210, 211, 0.1);
  border: 1px solid rgba(0, 210, 211, 0.3);
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  text-align: left;
}

.notice-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.notice-text h3 {
  color: var(--accent-color);
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
}

.notice-text p {
  color: var(--text-secondary);
  font-size: 0.9rem;
  margin: 0;
}

.login-methods {
  margin-bottom: 2rem;
}

.error-message {
  background: rgba(233, 69, 96, 0.1);
  border: 1px solid rgba(233, 69, 96, 0.3);
  border-radius: 8px;
  padding: 1rem;
  margin-bottom: 1rem;
  color: #e94560;
  font-size: 0.9rem;
  text-align: center;
}

.google-signin-button {
  display: flex;
  justify-content: center;
  width: 100%;
}

.login-benefits {
  margin-bottom: 2rem;
  text-align: left;
}

.login-benefits h3 {
  color: var(--text-primary);
  text-align: center;
  margin-bottom: 1.5rem;
  font-size: 1.3rem;
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
}

.benefit-item {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 1.5rem;
  text-align: center;
}

.benefit-icon {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.benefit-item h4 {
  color: var(--text-primary);
  font-size: 0.95rem;
  margin-bottom: 0.5rem;
}

.benefit-item p {
  color: var(--text-secondary);
  font-size: 0.8rem;
  line-height: 1.4;
}

.privacy-section {
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  text-align: left;
}

.privacy-section h4 {
  color: var(--text-primary);
  margin-bottom: 1rem;
  font-size: 1rem;
}

.privacy-section ul {
  list-style: none;
  padding: 0;
}

.privacy-section li {
  color: var(--text-secondary);
  font-size: 0.85rem;
  line-height: 1.4;
  margin-bottom: 0.5rem;
  padding-left: 1rem;
  position: relative;
}

.privacy-section li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: var(--accent-color);
  font-weight: bold;
}

.back-option {
  padding-top: 1rem;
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
  font-size: 0.9rem;
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-primary);
}

@media (max-width: 768px) {
  .login-page {
    padding: 1rem;
  }
  
  .login-container {
    padding: 2rem;
  }
  
  .logo h1 {
    font-size: 1.5rem;
  }
  
  .benefits-grid {
    grid-template-columns: 1fr;
  }
  
  .first-analysis-notice {
    flex-direction: column;
    text-align: center;
  }
}
</style>