import { jwtDecode } from 'jwt-decode'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3002/api'
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID

interface ApiResponse<T = any> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

interface User {
  id: string
  email: string
  name: string
  picture?: string
  googleId: string
}

interface AuthResponse {
  user: User
  accessToken: string
  refreshToken: string
}

class AuthService {
  private accessToken: string | null = null
  private refreshToken: string | null = null
  private user: User | null = null

  constructor() {
    this.loadFromStorage()
  }

  // Carregar tokens do localStorage
  private loadFromStorage() {
    this.accessToken = localStorage.getItem('accessToken')
    this.refreshToken = localStorage.getItem('refreshToken')
    const userStr = localStorage.getItem('user')
    if (userStr) {
      try {
        this.user = JSON.parse(userStr)
      } catch (e) {
        console.error('Erro ao parsear usuário do localStorage:', e)
      }
    }
  }

  // Salvar tokens no localStorage
  private saveToStorage(authData: AuthResponse) {
    this.accessToken = authData.accessToken
    this.refreshToken = authData.refreshToken
    this.user = authData.user

    localStorage.setItem('accessToken', authData.accessToken)
    localStorage.setItem('refreshToken', authData.refreshToken)
    localStorage.setItem('user', JSON.stringify(authData.user))
  }

  // Limpar dados de autenticação
  private clearStorage() {
    this.accessToken = null
    this.refreshToken = null
    this.user = null

    localStorage.removeItem('accessToken')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('user')
  }

  // Inicializar Google Identity Services
  initializeGoogleAuth(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (!GOOGLE_CLIENT_ID) {
        reject(new Error('GOOGLE_CLIENT_ID não configurado'))
        return
      }

      // Carregar script do Google Identity Services
      if (!document.getElementById('google-identity-script')) {
        const script = document.createElement('script')
        script.id = 'google-identity-script'
        script.src = 'https://accounts.google.com/gsi/client'
        script.onload = () => {
          // Inicializar Google Identity Services
          if (window.google) {
            window.google.accounts.id.initialize({
              client_id: GOOGLE_CLIENT_ID,
              callback: this.handleGoogleCallback.bind(this)
            })
            resolve()
          } else {
            reject(new Error('Google Identity Services não carregou'))
          }
        }
        script.onerror = () => reject(new Error('Erro ao carregar Google Identity Services'))
        document.head.appendChild(script)
      } else {
        resolve()
      }
    })
  }

  // Callback do Google Identity Services
  private async handleGoogleCallback(response: any) {
    try {
      const result = await this.loginWithGoogle(response.credential)
      // Emitir evento personalizado para notificar componentes
      window.dispatchEvent(new CustomEvent('google-auth-success', { detail: result }))
    } catch (error) {
      console.error('Erro no callback do Google:', error)
      window.dispatchEvent(new CustomEvent('google-auth-error', { detail: error }))
    }
  }

  // Login com Google (enviar ID token para backend)
  async loginWithGoogle(idToken: string): Promise<AuthResponse> {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/google`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ token: idToken })
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const result: ApiResponse<AuthResponse> = await response.json()

      if (!result.success || !result.data) {
        throw new Error(result.error || 'Erro na autenticação')
      }

      this.saveToStorage(result.data)
      return result.data
    } catch (error) {
      console.error('Erro no login com Google:', error)
      throw error
    }
  }

  // Mostrar popup de login do Google (método simplificado)
  async showGoogleLogin(): Promise<void> {
    if (!window.google) {
      throw new Error('Google Identity Services não inicializado')
    }

    return new Promise((resolve) => {
      window.google.accounts.id.prompt((notification: any) => {
        resolve()
      })
    })
  }

  // Renderizar botão do Google (método alternativo)
  renderGoogleButton(elementId: string = 'google-signin-button') {
    if (!window.google) return

    window.google.accounts.id.renderButton(
      document.getElementById(elementId),
      {
        theme: 'outline',
        size: 'large',
        width: '100%'
      }
    )
  }

  // Verificar se o token está válido
  isTokenValid(): boolean {
    if (!this.accessToken) return false

    try {
      const decoded: any = jwtDecode(this.accessToken)
      const now = Date.now() / 1000
      return decoded.exp > now
    } catch (e) {
      return false
    }
  }

  // Renovar token usando refresh token
  async refreshAccessToken(): Promise<boolean> {
    if (!this.refreshToken) return false

    try {
      const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ refreshToken: this.refreshToken })
      })

      if (!response.ok) return false

      const result: ApiResponse<{ accessToken: string; refreshToken: string }> = await response.json()

      if (result.success && result.data) {
        this.accessToken = result.data.accessToken
        this.refreshToken = result.data.refreshToken
        localStorage.setItem('accessToken', result.data.accessToken)
        localStorage.setItem('refreshToken', result.data.refreshToken)
        return true
      }

      return false
    } catch (error) {
      console.error('Erro ao renovar token:', error)
      return false
    }
  }

  // Obter token de acesso (com renovação automática)
  async getAccessToken(): Promise<string | null> {
    if (!this.accessToken) return null

    if (!this.isTokenValid()) {
      const renewed = await this.refreshAccessToken()
      if (!renewed) {
        this.logout()
        return null
      }
    }

    return this.accessToken
  }

  // Logout
  async logout(): Promise<void> {
    try {
      if (this.accessToken) {
        await fetch(`${API_BASE_URL}/auth/logout`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${this.accessToken}`
          }
        })
      }
    } catch (error) {
      console.error('Erro no logout:', error)
    } finally {
      this.clearStorage()
    }
  }

  // Getters
  getUser(): User | null {
    return this.user
  }

  isAuthenticated(): boolean {
    return this.user !== null && this.isTokenValid()
  }
}

// Declarar tipos para Google Identity Services
declare global {
  interface Window {
    google: {
      accounts: {
        id: {
          initialize: (config: any) => void
          prompt: (callback?: (notification: any) => void) => void
          renderButton: (element: HTMLElement | null, config: any) => void
        }
      }
    }
  }
}

export const authService = new AuthService()
export type { User, AuthResponse }
