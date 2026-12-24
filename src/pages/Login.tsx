import { useState, useCallback } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { AlertCircle, RefreshCw } from 'lucide-react'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { useMockAuth } from '../contexts/MockAuthContext'

export function LoginPage() {
  const { isAuthenticated, isLoading, isEmailConfirmed, authError, signIn, resendConfirmationEmail } = useMockAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [localError, setLocalError] = useState<string | null>(null)

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  const handleSubmit = useCallback((event: React.FormEvent) => {
    event.preventDefault()
    setLocalError(null)

    if (!isEmailValid) {
      setLocalError('Informe um e-mail válido.')
      return
    }
    if (password.length === 0) {
      setLocalError('Informe sua senha.')
      return
    }

    signIn(email, password)
  }, [email, password, isEmailValid, signIn])

  if (isAuthenticated) {
    navigate('/gerador')
    return null
  }

  const emailNotConfirmed = !isEmailConfirmed && authError !== null

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-md px-4 py-12">
        <div className="bg-card border border-border rounded-xl shadow-sm p-8">
          <h1 className="text-text-h1 font-bold text-text-primary mb-6">Entrar</h1>

          {emailNotConfirmed && (
            <div className="rounded-md bg-warning/10 border border-warning/20 p-4 mb-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-warning shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-medium text-warning">E-mail não confirmado</h3>
                  <p className="text-text-sm text-text-secondary mt-1">
                    Antes de fazer login, confirme seu e-mail. Verifique sua caixa de entrada e clique no link de confirmação.
                  </p>
                  <button
                    onClick={resendConfirmationEmail}
                    disabled={isLoading}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-hover underline underline-offset-4"
                  >
                    {isLoading ? (
                      <RefreshCw className="w-3 h-3 animate-spin" aria-hidden="true" />
                    ) : (
                      <RefreshCw className="w-3 h-3" aria-hidden="true" />
                    )}
                    Reenviar e-mail de confirmação
                  </button>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-text-primary text-sm font-medium mb-1">
                E-mail
              </label>
              <Input
                id="login-email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                error={!isEmailValid && email.length > 0}
                required
                aria-describedby={!isEmailValid && email.length > 0 ? 'login-email-error' : undefined}
              />
              {!isEmailValid && email.length > 0 && (
                <p id="login-email-error" className="text-error text-xs mt-1">
                  Informe um e-mail válido.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="login-senha" className="block text-text-primary text-sm font-medium mb-1">
                Senha
              </label>
              <Input
                id="login-senha"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                aria-describedby="login-senha-error"
              />
            </div>

            {localError && (
              <p id="login-senha-error" className="text-error text-xs mt-1">
                {localError}
              </p>
            )}

            <Button
              variant="primary"
              size="lg"
              className="w-full"
              type="submit"
              disabled={isLoading || (!isEmailValid || password.length === 0)}
              loading={isLoading}
            >
              Entrar
            </Button>
          </form>

          <p className="mt-4 text-text-secondary text-sm text-center">
            Não tem conta?{' '}
            <Link to="/registro" className="text-primary hover:text-primary-hover font-medium">
              Cadastre-se
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
