# 🚀 Guia Completo de Configuração - Life Expectancy PWA

## 📋 **Checklist de Configuração**

- [ ] 1. Configurar banco Neon
- [ ] 2. Configurar Google OAuth
- [ ] 3. Criar arquivos .env
- [ ] 4. Instalar dependências
- [ ] 5. Testar aplicação

---

## 🗄️ **1. Configurar Banco Neon**

### 1.1 Criar projeto no Neon
1. Acesse [neon.tech](https://neon.tech)
2. Faça login/cadastro gratuito
3. Clique em **Create Project**
4. Configure:
   - **Project name**: `life-expectancy-pwa`
   - **Region**: Escolha a mais próxima (ex: `us-east-1`)
   - **PostgreSQL version**: Deixe a padrão

### 1.2 Executar script SQL
1. No dashboard do Neon, clique em **SQL Editor**
2. Cole o conteúdo do arquivo `database/init.sql`
3. Clique em **Run** para executar
4. Verifique se as tabelas foram criadas: `users` e `analyses`

### 1.3 Obter connection string
1. No dashboard, vá em **Connection Details**
2. Copie a **Connection String** (formato PostgreSQL)
3. Exemplo: `postgresql://username:password@ep-xxx.us-east-1.aws.neon.tech/neondb`

---

## 🔐 **2. Configurar Google OAuth**

### 2.1 Google Cloud Console
1. Acesse [console.cloud.google.com](https://console.cloud.google.com)
2. Crie um novo projeto:
   - **Project name**: `life-expectancy-pwa`
   - **Organization**: Sua conta pessoal

### 2.2 Ativar APIs necessárias
1. Vá em **APIs & Services** → **Library**
2. Procure e ative:
   - **Google+ API** (ou **Google Identity Services**)

### 2.3 Configurar OAuth 2.0
1. Vá em **APIs & Services** → **Credentials**
2. Clique em **Create Credentials** → **OAuth 2.0 Client IDs**
3. Se solicitado, configure a **OAuth consent screen**:
   - **User Type**: External
   - **App name**: Life Expectancy PWA
   - **User support email**: Seu email
   - **Developer contact**: Seu email
4. Criar OAuth Client ID:
   - **Application type**: Web application
   - **Name**: Life Expectancy PWA Client
   - **Authorized JavaScript origins**:
     ```
     http://localhost:5173
     http://localhost:5174
     ```
   - **Authorized redirect URIs**:
     ```
     http://localhost:5173
     http://localhost:5174
     ```

### 2.4 Obter credenciais
Após criar, você receberá:
- **Client ID**: `xxx.apps.googleusercontent.com`
- **Client Secret**: `GOCSPX-xxx`

---

## ⚙️ **3. Criar Arquivos .env**

### 3.1 Backend (.env)
Crie o arquivo `back/.env` com:

```env
# Porta do servidor
PORT=3002
NODE_ENV=development

# Database PostgreSQL (Cole sua connection string do Neon aqui)
DATABASE_URL=postgresql://username:password@hostname:5432/database
DB_SSL=true
DB_LOGGING=false

# JWT Secret (gere uma chave forte - pode usar: openssl rand -base64 32)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Google OAuth (do Google Cloud Console)
GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_google_client_secret

# APIs Externas
AGIFY_API_URL=https://api.agify.io

# Limites de upload
MAX_PHOTO_SIZE=5242880
ALLOWED_IMAGE_TYPES=image/jpeg,image/png,image/webp
```

### 3.2 Frontend (.env)
Crie o arquivo `front/.env` com:

```env
# URL da API do backend
VITE_API_URL=http://localhost:3002/api

# Google OAuth Client ID (mesmo Client ID do backend)
VITE_GOOGLE_CLIENT_ID=your_google_client_id.apps.googleusercontent.com
```

---

## 📦 **4. Instalar Dependências**

### 4.1 Instalar todas as dependências
```bash
# Na raiz do projeto
npm run install:all
```

### 4.2 Verificar instalação
```bash
# Verificar se o backend tem as novas dependências
cd back
npm list sequelize google-auth-library

# Verificar se o frontend tem jwt-decode
cd ../front
npm list jwt-decode
```

---

## 🧪 **5. Testar Aplicação**

### 5.1 Iniciar em modo desenvolvimento
```bash
# Na raiz do projeto
npm run dev
```

### 5.2 Verificar endpoints
1. **Health check**: http://localhost:3002/health
2. **Frontend**: http://localhost:5173
3. **Database connection**: Verifique no console se aparece "🗄️ Database connected and synced"

### 5.3 Testar fluxo completo
1. **Primeira análise (anônima)**:
   - Acesse http://localhost:5173
   - Clique em "Descobrir Minha Expectativa"
   - Complete as 4 etapas (fotos, dados, histórico médico)
   - Verifique se o resultado é exibido
   - Confirme que foi redirecionado para login

2. **Login com Google**:
   - Na tela de login, clique em "Continuar com Google"
   - Faça login com sua conta Google
   - Verifique se foi redirecionado de volta para análise

3. **Análise rápida (autenticado)**:
   - Faça uma nova análise (agora como usuário logado)
   - Verifique se o processo é mais rápido (sem fotos)

4. **Histórico**:
   - Acesse o histórico de análises
   - Verifique se suas análises anteriores estão listadas

---

## 🔧 **Comandos Úteis**

### Gerar JWT Secret forte
```bash
# No terminal
openssl rand -base64 32
```

### Verificar conexão com banco
```bash
# No backend
cd back
npm run dev
# Procure por "🗄️ Database connected and synced"
```

### Verificar logs do banco (se necessário)
Altere no `.env`:
```env
DB_LOGGING=true
```

---

## 🚨 **Troubleshooting**

### Erro de conexão com banco
- Verifique se a `DATABASE_URL` está correta
- Confirme se o banco Neon está ativo
- Teste a conexão diretamente no SQL Editor do Neon

### Erro no Google Auth
- Verifique se o `GOOGLE_CLIENT_ID` está correto em ambos os `.env`
- Confirme se as URLs estão autorizadas no Google Cloud Console
- Verifique se a Google+ API está ativada

### Erro de CORS
- Confirme se está acessando `http://localhost:5173` ou `5174`
- Verifique se o backend está rodando na porta 3002

---

## 📝 **Próximos Passos Após Configuração**

1. **Testar Google Auth real no frontend**
2. **Implementar refresh automático de tokens**
3. **Adicionar ícones PWA personalizados**
4. **Configurar cache offline avançado**
5. **Deploy em produção (Vercel + Railway/Render)**

---

**🎉 Após seguir este guia, sua aplicação estará 100% funcional com banco real e Google Auth!**
