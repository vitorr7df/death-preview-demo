# 🧠 Life Expectancy - PWA de Previsão de Vida com IA

Um aplicativo PWA (Progressive Web App) que utiliza Inteligência Artificial para calcular a expectativa de vida baseada em análise biométrica, histórico médico e fatores de estilo de vida.

## 🎯 Funcionalidades

- **Análise Biométrica**: Upload de 3 fotos em ângulos diferentes
- **Análise de Nome**: Integração com API Agify para estimativa baseada no nome
- **Histórico Médico**: Coleta de dados pessoais e familiares
- **Fatores de Estilo de Vida**: Análise de hábitos que impactam a longevidade
- **Primeira Análise Gratuita**: Sem necessidade de cadastro
- **Sistema de Login**: Google Auth + JWT para análises subsequentes
- **PWA**: Funciona offline e pode ser instalado como app

## 🛠️ Tecnologias

### Frontend
- **Vue 3** + TypeScript
- **Vite** (build tool)
- **Vue Router** (navegação)
- **Pinia** (gerenciamento de estado)
- **PWA Plugin** (funcionalidades offline)

### Backend
- **Node.js** + Express
- **TypeScript**
- **JWT** (autenticação)
- **Multer** (upload de arquivos)
- **Neon DB** (PostgreSQL)
- **Google OAuth**

### APIs Externas
- **Agify API** - Estimativa de idade por nome
- **Google Auth** - Autenticação de usuários

## 🚀 Como Executar

### Pré-requisitos
- Node.js (v18+)
- npm ou yarn
- Conta no Neon DB (PostgreSQL gratuito)
- Projeto Google Cloud (para OAuth)

### 1. Clonar o Repositório
\`\`\`bash
git clone <url-do-repositorio>
cd death-preview-demo
\`\`\`

### 2. Configurar Backend

\`\`\`bash
cd back
npm install
\`\`\`

Criar arquivo \`.env\` baseado no \`.env.example\`:
\`\`\`bash
cp .env.example .env
\`\`\`

Configurar as variáveis de ambiente no \`.env\`:
\`\`\`env
PORT=3001
NODE_ENV=development
DATABASE_URL=postgresql://username:password@hostname:port/database?sslmode=require
JWT_SECRET=sua_chave_jwt_super_secreta
GOOGLE_CLIENT_ID=seu_google_client_id
GOOGLE_CLIENT_SECRET=seu_google_client_secret
\`\`\`

Executar o backend:
\`\`\`bash
npm run dev
\`\`\`

### 3. Configurar Frontend

\`\`\`bash
cd ../front
npm install
npm run dev
\`\`\`

### 4. Acessar a Aplicação

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001
- Health Check: http://localhost:3001/health

## 📁 Estrutura do Projeto

\`\`\`
death-preview-demo/
├── back/                          # Backend Node.js
│   ├── src/
│   │   ├── controllers/           # Controllers da API
│   │   ├── middleware/            # Middlewares (auth, validation, etc)
│   │   ├── routes/               # Rotas da API
│   │   ├── services/             # Serviços (IA, APIs externas)
│   │   ├── types/                # Tipos TypeScript
│   │   └── index.ts              # Entrada principal
│   ├── package.json
│   └── tsconfig.json
├── front/                        # Frontend Vue 3
│   ├── src/
│   │   ├── components/           # Componentes Vue
│   │   ├── views/               # Páginas/Views
│   │   ├── router/              # Configuração de rotas
│   │   ├── stores/              # Stores Pinia
│   │   └── main.ts              # Entrada principal
│   ├── package.json
│   ├── vite.config.ts
│   └── index.html
└── README.md
\`\`\`

## 🔬 Como Funciona a IA

### 1. Análise do Nome (API Agify)
- Extrai o primeiro nome do usuário
- Consulta a API Agify para estimativa de idade
- Calcula expectativa base usando dados estatísticos

### 2. Análise Biométrica (Simulada)
- Processa 3 fotos em ângulos diferentes
- **Nota**: Atualmente simulada; implementação real requereria:
  - TensorFlow.js ou similar para detecção facial
  - Modelos ML treinados para estimativa de idade
  - Análise de características faciais

### 3. Fatores Médicos e de Estilo de Vida
- **Histórico Médico**: Doenças crônicas, cirurgias, medicamentos
- **Histórico Familiar**: Longevidade dos pais/avós, doenças hereditárias
- **Estilo de Vida**: Tabagismo, álcool, exercício, dieta, estresse, sono

### 4. Algoritmo de Cálculo
\`\`\`
Expectativa Final = Base (76 anos no Brasil) 
                  + Ajuste do Nome 
                  + Ajuste Biométrico 
                  + Ajuste Médico 
                  + Ajuste Familiar 
                  + Ajuste de Estilo de Vida
\`\`\`

## 🎨 Design e UX

### Paleta de Cores
- **Primária**: #e94560 (Vermelho vibrante)
- **Secundária**: #f39c12 (Laranja)
- **Accent**: #00d2d3 (Ciano)
- **Background**: Gradiente escuro (#0f0f23 → #1a1a2e)

### Animações
- Circuitos de IA animados
- Efeitos de pulse e glow
- Transições suaves entre páginas
- Loading states interativos

## 🔒 Segurança e Privacidade

- **Primeira análise**: Sem coleta de dados pessoais
- **Fotos**: Processadas localmente (não armazenadas)
- **Dados sensíveis**: Criptografados no banco
- **Tokens JWT**: Expiração de 1 hora
- **CORS**: Configurado para domínios específicos

## 🚧 Próximos Passos

### Fase 1 - MVP Completo
- [ ] Implementar página de análise com captura de fotos
- [ ] Criar formulário de coleta de dados
- [ ] Integrar Google Auth
- [ ] Configurar Neon DB
- [ ] Sistema de localStorage para primeira análise

### Fase 2 - IA Avançada
- [ ] Implementar análise facial real (TensorFlow.js)
- [ ] Treinar modelo para estimativa de idade
- [ ] Melhorar algoritmo de cálculo
- [ ] Adicionar mais fatores de risco

### Fase 3 - Funcionalidades Avançadas
- [ ] Dashboard de usuário
- [ ] Histórico de análises
- [ ] Recomendações personalizadas
- [ ] Sistema de notificações
- [ ] Compartilhamento de resultados

## 📄 Licença

Este projeto é apenas para fins educacionais e demonstração. Não deve ser usado como ferramenta médica real.

---

**⚠️ Aviso Importante**: Este aplicativo é apenas para entretenimento e demonstração técnica. Os resultados não devem ser considerados como diagnóstico médico ou aconselhamento profissional de saúde.