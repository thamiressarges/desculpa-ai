import { createContext, useContext, useState, type ReactNode } from 'react'
import type { User } from '../mocks/users'
import { showInfo } from '../lib/toast'

interface MockAuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  isEmailConfirmed: boolean
  authError: string | null
  signIn: (email: string, _password: string) => void
  signOut: () => void
  resendConfirmationEmail: () => void
}

const MockAuthContext = createContext<MockAuthContextType | undefined>(undefined)

export function MockAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isEmailConfirmed, setIsEmailConfirmed] = useState(false)
  const [authError, setAuthError] = useState<string | null>(null)

  const signIn = (email: string, _password: string) => {
    setIsLoading(true)
    setAuthError(null)

    if (!isEmailConfirmed) {
      setIsLoading(false)
      setAuthError('Antes de fazer login, confirme seu e-mail. Verifique sua caixa de entrada e clique no link de confirmação.')
      return
    }

    setTimeout(() => {
      setUser({
        id: '11111111-1111-1111-1111-111111111111',
        name: 'Usuário Exemplo Um',
        email,
      })
      setIsLoading(false)
    }, 600)
  }

  const signOut = () => {
    setIsLoading(true)
    setTimeout(() => {
      setUser(null)
      setIsLoading(false)
    }, 400)
  }

  const resendConfirmationEmail = () => {
    setIsLoading(true)
    showInfo('E-mail de confirmação reenviado! Verifique sua caixa de entrada.')
    setTimeout(() => {
      setIsEmailConfirmed(true)
      setIsLoading(false)
    }, 1000)
  }

  return (
    <MockAuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, isEmailConfirmed, authError, signIn, signOut, resendConfirmationEmail }}>
      {children}
    </MockAuthContext.Provider>
  )
}

export function useMockAuth() {
  const context = useContext(MockAuthContext)
  if (context === undefined) {
    throw new Error('useMockAuth deve ser usado dentro de MockAuthProvider')
  }
  return context
}
