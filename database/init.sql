-- Life Expectancy PWA - Database Schema
-- Execute este script no seu banco Neon PostgreSQL

-- Extensão para UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Tabela de usuários
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(255) NOT NULL,
    picture VARCHAR(500),
    "googleId" VARCHAR(255) NOT NULL UNIQUE,
    "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    "updatedAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tipo ENUM para análises
CREATE TYPE analysis_type AS ENUM ('complete', 'quick');

-- Tabela de análises
CREATE TABLE IF NOT EXISTS analyses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "userId" UUID REFERENCES users(id) ON DELETE SET NULL,
    type analysis_type NOT NULL,
    "fullName" VARCHAR(255) NOT NULL,
    "resultJson" JSONB NOT NULL,
    "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    "updatedAt" TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_google_id ON users("googleId");
CREATE INDEX IF NOT EXISTS idx_analyses_user_id ON analyses("userId");
CREATE INDEX IF NOT EXISTS idx_analyses_created_at ON analyses("createdAt");
CREATE INDEX IF NOT EXISTS idx_analyses_type ON analyses(type);

-- Trigger para atualizar updatedAt automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW."updatedAt" = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at 
    BEFORE UPDATE ON users 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_analyses_updated_at 
    BEFORE UPDATE ON analyses 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Comentários nas tabelas
COMMENT ON TABLE users IS 'Tabela de usuários autenticados via Google OAuth';
COMMENT ON TABLE analyses IS 'Tabela de análises de expectativa de vida realizadas';

COMMENT ON COLUMN users.id IS 'ID único do usuário (UUID)';
COMMENT ON COLUMN users.email IS 'Email do usuário (único)';
COMMENT ON COLUMN users.name IS 'Nome completo do usuário';
COMMENT ON COLUMN users.picture IS 'URL da foto de perfil do Google';
COMMENT ON COLUMN users."googleId" IS 'ID único do Google (sub claim do JWT)';

COMMENT ON COLUMN analyses.id IS 'ID único da análise (UUID)';
COMMENT ON COLUMN analyses."userId" IS 'ID do usuário (NULL para análises anônimas)';
COMMENT ON COLUMN analyses.type IS 'Tipo de análise: complete (com fotos) ou quick (sem fotos)';
COMMENT ON COLUMN analyses."fullName" IS 'Nome completo usado na análise';
COMMENT ON COLUMN analyses."resultJson" IS 'Resultado completo da análise em formato JSON';
