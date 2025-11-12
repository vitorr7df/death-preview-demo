<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <div class="hero-text">
          <h1 class="hero-title">
            <span class="gradient-text">Life Expectancy</span>
            <span class="subtitle">Previsão de Vida com IA</span>
          </h1>
          
          <p class="hero-description">
            Descubra sua expectativa de vida usando nossa avançada 
            <strong class="highlight">Inteligência Artificial</strong> que analisa 
            múltiplos fatores biométricos, genéticos e comportamentais.
          </p>

          <div class="features">
            <div class="feature">
              <div class="feature-icon">🧠</div>
              <span>Análise de IA Avançada</span>
            </div>
            <div class="feature">
              <div class="feature-icon">📊</div>
              <span>Big Data Analytics</span>
            </div>
            <div class="feature">
              <div class="feature-icon">🔬</div>
              <span>Análise Biométrica</span>
            </div>
          </div>

          <button @click="startAnalysis" class="cta-button">
            <span class="cta-text">Descobrir Minha Expectativa de Vida</span>
            <div class="cta-pulse"></div>
          </button>

          <p class="disclaimer">
            * Primeira análise gratuita • Tecnologia baseada em machine learning
          </p>
        </div>

        <div class="hero-visual">
          <div class="ai-animation">
            <div class="brain-circuit">
              <div class="circuit-node" v-for="i in 8" :key="i"></div>
            </div>
            <div class="data-stream">
              <div class="data-point" v-for="i in 12" :key="i"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- How it Works Section -->
    <section class="how-it-works">
      <h2>Como Funciona Nossa IA</h2>
      <div class="steps">
        <div class="step">
          <div class="step-number">1</div>
          <h3>Análise Facial</h3>
          <p>Três fotos em ângulos diferentes para análise biométrica completa</p>
        </div>
        <div class="step">
          <div class="step-number">2</div>
          <h3>Dados Pessoais</h3>
          <p>Nome completo e histórico médico familiar para análise genética</p>
        </div>
        <div class="step">
          <div class="step-number">3</div>
          <h3>IA Processing</h3>
          <p>Algoritmos avançados processam todos os dados em tempo real</p>
        </div>
        <div class="step">
          <div class="step-number">4</div>
          <h3>Resultado</h3>
          <p>Previsão detalhada com fatores de risco e recomendações</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const startAnalysis = () => {
  router.push('/analysis')
}
</script>

<style scoped>
.home {
  min-height: 100vh;
}

.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 2rem;
  position: relative;
  overflow: hidden;
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.hero-text {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 1rem;
}

.gradient-text {
  background: linear-gradient(45deg, var(--primary-color), var(--secondary-color), var(--accent-color));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  display: block;
}

.subtitle {
  display: block;
  font-size: 1.8rem;
  color: var(--text-secondary);
  font-weight: 300;
  margin-top: 0.5rem;
}

.hero-description {
  font-size: 1.2rem;
  line-height: 1.6;
  color: var(--text-secondary);
  margin: 2rem 0;
}

.highlight {
  color: var(--accent-color);
  font-weight: 600;
}

.features {
  display: flex;
  gap: 1.5rem;
  margin: 2rem 0;
  flex-wrap: wrap;
}

.feature {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.05);
  padding: 0.8rem 1rem;
  border-radius: 25px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.feature-icon {
  font-size: 1.2rem;
}

.cta-button {
  position: relative;
  background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
  color: white;
  border: none;
  padding: 1.2rem 2.5rem;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  margin: 2rem 0;
  max-width: fit-content;
  overflow: hidden;
  transition: all 0.3s ease;
}

.cta-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 30px rgba(233, 69, 96, 0.4);
}

.cta-pulse {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.2), transparent);
  animation: pulse-wave 2s infinite;
}

@keyframes pulse-wave {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.disclaimer {
  font-size: 0.9rem;
  color: var(--text-secondary);
  font-style: italic;
}

.hero-visual {
  display: flex;
  align-items: center;
  justify-content: center;
}

.ai-animation {
  position: relative;
  width: 300px;
  height: 300px;
}

.brain-circuit {
  position: absolute;
  width: 100%;
  height: 100%;
  border: 2px solid var(--accent-color);
  border-radius: 50%;
  animation: rotate 20s linear infinite;
}

.circuit-node {
  position: absolute;
  width: 8px;
  height: 8px;
  background: var(--accent-color);
  border-radius: 50%;
  animation: glow 2s ease-in-out infinite;
}

.circuit-node:nth-child(1) { top: 10%; left: 50%; transform: translateX(-50%); }
.circuit-node:nth-child(2) { top: 25%; right: 15%; }
.circuit-node:nth-child(3) { top: 50%; right: 5%; transform: translateY(-50%); }
.circuit-node:nth-child(4) { bottom: 25%; right: 15%; }
.circuit-node:nth-child(5) { bottom: 10%; left: 50%; transform: translateX(-50%); }
.circuit-node:nth-child(6) { bottom: 25%; left: 15%; }
.circuit-node:nth-child(7) { top: 50%; left: 5%; transform: translateY(-50%); }
.circuit-node:nth-child(8) { top: 25%; left: 15%; }

.data-stream {
  position: absolute;
  width: 200px;
  height: 200px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.data-point {
  position: absolute;
  width: 4px;
  height: 4px;
  background: var(--primary-color);
  border-radius: 50%;
  animation: data-flow 3s ease-in-out infinite;
}

.data-point:nth-child(odd) {
  animation-delay: -1s;
  background: var(--secondary-color);
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes data-flow {
  0%, 100% { 
    opacity: 0; 
    transform: scale(0.5) translateY(0);
  }
  50% { 
    opacity: 1; 
    transform: scale(1) translateY(-20px);
  }
}

.how-it-works {
  padding: 4rem 2rem;
  text-align: center;
  background: rgba(255, 255, 255, 0.02);
}

.how-it-works h2 {
  font-size: 2.5rem;
  margin-bottom: 3rem;
  color: var(--text-primary);
}

.steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  max-width: 1000px;
  margin: 0 auto;
}

.step {
  padding: 2rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 15px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: transform 0.3s ease;
}

.step:hover {
  transform: translateY(-5px);
}

.step-number {
  width: 50px;
  height: 50px;
  background: linear-gradient(45deg, var(--primary-color), var(--secondary-color));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  margin: 0 auto 1rem;
}

.step h3 {
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: var(--text-primary);
}

.step p {
  color: var(--text-secondary);
  line-height: 1.6;
}

@media (max-width: 768px) {
  .hero-content {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .features {
    justify-content: center;
  }
  
  .ai-animation {
    width: 200px;
    height: 200px;
  }
}
</style>