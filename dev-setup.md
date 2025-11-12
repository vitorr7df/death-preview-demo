# 🚀 Guia de Configuração para Desenvolvimento

## ✅ Status Atual do Projeto

### Concluído:
- ✅ **Frontend Vue 3 + TypeScript + PWA** - Configurado e funcionando
- ✅ **Backend Node.js + Express + TypeScript** - Estrutura completa
- ✅ **Landing Page** - Interface chamativa com animações de IA
- ✅ **Sistema de Captura de Fotos** - 3 ângulos diferentes + upload
- ✅ **Formulários Completos** - Dados pessoais e histórico médico
- ✅ **Página de Resultados** - Visualização completa da análise
- ✅ **Sistema localStorage** - Primeira análise gratuita
- ✅ **Serviços de API** - Integração frontend-backend
- ✅ **Página de Login** - Interface Google Auth

### Próximos Passos (Para Implementação Futura):
- 🔄 **Integração API Agify** - Análise real de nomes
- 🔄 **Google Auth Real** - Autenticação funcional
- 🔄 **Banco de Dados Neon** - Persistência de dados
- 🔄 **IA de Análise Real** - Algoritmos avançados

## 🛠️ Como Executar o Projeto

### 1. Instalação das Dependências
```bash
# Na raiz do projeto
npm run install:all
```

### 2. Executar em Modo Desenvolvimento
```bash
# Rodar frontend e backend simultaneamente
npm run dev

# Ou executar separadamente:
npm run dev:front  # Frontend em http://localhost:5173
npm run dev:back   # Backend em http://localhost:3001
```

### 3. Configurar Variáveis de Ambiente

#### Backend (.env)
```env
PORT=3001
NODE_ENV=development
DATABASE_URL=postgresql://username:password@hostname:port/database?sslmode=require
JWT_SECRET=sua_chave_jwt_super_secreta
GOOGLE_CLIENT_ID=seu_google_client_id
GOOGLE_CLIENT_SECRET=seu_google_client_secret
```

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:3001/api
VITE_GOOGLE_CLIENT_ID=seu_google_client_id
```

## 🎯 Funcionalidades Implementadas

### Frontend (Vue 3 + TypeScript)
- **PWA**: Funciona offline e pode ser instalado
- **Responsivo**: Adaptado para mobile e desktop
- **Captura de Fotos**: Camera API + upload de arquivos
- **Formulários Avançados**: Validação e UX otimizada
- **Animações**: Efeitos visuais para IA e loading
- **Router**: Navegação entre páginas
- **State Management**: Gerenciamento de estado
- **TypeScript**: Tipagem completa

### Backend (Node.js + Express)
- **API RESTful**: Endpoints organizados
- **TypeScript**: Código tipado e robusto
- **Middleware**: Autenticação, validação, logs
- **Upload de Arquivos**: Multer para imagens
- **Segurança**: Helmet, CORS, validações
- **Estrutura Modular**: Controllers, services, types

### Simulação de IA
- **Análise de Nome**: Via API Agify (estrutura pronta)
- **Análise Biométrica**: Simulação baseada em fotos
- **Cálculo de Expectativa**: Algoritmo multi-fatorial
- **Fatores de Risco**: Identificação automática
- **Recomendações**: Sugestões personalizadas

## 📱 Fluxo da Aplicação

1. **Landing Page**: Apresentação chamativa da IA
2. **Captura de Fotos**: 3 ângulos para análise biométrica
3. **Dados Pessoais**: Nome completo e idade (opcional)
4. **Histórico Médico**: Doenças, família, estilo de vida
5. **Processamento IA**: Animação de análise em tempo real
6. **Resultados**: Expectativa de vida detalhada
7. **Login**: Para análises futuras (Google Auth)
8. **Dashboard**: Histórico e análises avançadas (futuro)

## 🔧 Tecnologias Utilizadas

### Frontend
- Vue 3 (Composition API)
- TypeScript
- Vite (Build tool)
- Vue Router
- Pinia (State)
- PWA Plugin
- CSS3 (Animações)

### Backend
- Node.js
- Express.js
- TypeScript
- JWT (Auth)
- Multer (Upload)
- Axios (HTTP)
- PostgreSQL (Futuro)

### APIs e Serviços
- Agify API (Análise de nomes)
- Google OAuth 2.0
- Neon DB (PostgreSQL gratuito)

## 🎨 Design System

### Paleta de Cores
- **Primária**: #e94560 (Vermelho vibrante)
- **Secundária**: #f39c12 (Laranja)
- **Accent**: #00d2d3 (Ciano)
- **Background**: Gradiente escuro (#0f0f23 → #1a1a2e)

### Componentes
- Botões com gradientes e animações
- Cards com glassmorphism
- Loading states com animações de IA
- Formulários com validação visual
- Progress indicators

## 🔒 Segurança e Privacidade

- **Primeira análise**: Sem coleta de dados
- **LocalStorage**: Apenas flag de primeira análise
- **JWT**: Tokens com expiração
- **Validação**: Input sanitization
- **CORS**: Configurado para domínios específicos
- **Helmet**: Headers de segurança

## 📊 Estrutura do Algoritmo de IA

```
Expectativa de Vida = Base (76 anos) + Ajustes

Ajustes:
├── Nome (API Agify): ±2 anos
├── Biométrico (Fotos): ±3 anos  
├── Médico: -5 a +2 anos
├── Familiar: -3 a +3 anos
└── Estilo de Vida: -8 a +8 anos

Fatores de Confiança:
├── Qualidade das fotos: 0-95%
├── Completude dos dados: 0-100%
└── Consistência: 0-100%
```

## 🚀 Deploy (Futuro)

### Frontend (Vercel/Netlify)
- Build otimizado com Vite
- PWA com service worker
- CDN global

### Backend (Railway/Heroku)
- Container Docker
- Variáveis de ambiente
- Logs estruturados

### Banco (Neon DB)
- PostgreSQL gratuito
- Backup automático
- SSL/TLS

---

**⚡ O projeto está funcional e pronto para desenvolvimento!**

Execute `npm run dev` na raiz para começar a usar.