import { createContext, useContext, useState, type ReactNode } from 'react'
import type { User } from '../mocks/users'

interface MockAuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  signIn: () => void
  signOut: () => void
}

const MockAuthContext = createContext<MockAuthContextType | undefined>(undefined)

export function MockAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const signIn = () => {
    setIsLoading(true)
    setTimeout(() => {
      setUser({
        id: '11111111-1111-1111-1111-111111111111',
        name: 'Usuário Exemplo Um',
        email: 'usuario.um@exemplo.com',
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

  return (
    <MockAuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, signIn, signOut }}>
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
