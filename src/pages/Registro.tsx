import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { CheckCircle2, Mail, AlertCircle } from 'lucide-react'
import { showSuccess } from '../lib/toast'
import { useAuth } from '../contexts/AuthContext'

interface PasswordCriterion {
  id: string
  label: string
  test: (password: string) => boolean
}

const PASSWORD_CRITERIA: PasswordCriterion[] = [
  { id: 'length', label: 'No mínimo 8 caracteres', test: (p) => p.length >= 8 },
  { id: 'uppercase', label: 'Letra maiúscula', test: (p) => /[A-Z]/.test(p) },
  { id: 'lowercase', label: 'Letra minúscula', test: (p) => /[a-z]/.test(p) },
  { id: 'number', label: 'Um número', test: (p) => /\d/.test(p) },
  { id: 'special', label: 'Um caractere especial', test: (p) => /[^A-Za-z0-9]/.test(p) },
]

export function RegistroPage() {
  const { signUp, isLoading, authError, clearError } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showSuccessMessage, setShowSuccessMessage] = useState(false)

  useEffect(() => {
    clearError()
  }, [clearError])

  const criteriaMet = PASSWORD_CRITERIA.filter((c) => c.test(password))
  const allCriteriaMet = criteriaMet.length === PASSWORD_CRITERIA.length
  const passwordsMatch = password === confirmPassword && password.length > 0
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const canSubmit = allCriteriaMet && passwordsMatch && isEmailValid && !isLoading

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    clearError()
    try {
      await signUp(email, password)
      setShowSuccessMessage(true)
      showSuccess('Conta criada com sucesso! Verifique seu e-mail para confirmar.')
    } catch {
      // AuthContext já define authError para exibição ao usuário
    }
  }

  if (showSuccessMessage) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="bg-card border border-border rounded-xl shadow-sm p-8 text-center max-w-md w-full">
          <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6 text-success">
            <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
          </div>
          <h1 className="text-text-h1 font-bold text-text-primary mb-4">Conta criada!</h1>
          <p className="text-text-secondary mb-8">
            Enviamos um e-mail de confirmação para{' '}
            <span className="font-medium text-text-primary">{email}</span>. Por
            favor, clique no link no e-mail para ativar sua conta.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-hover font-medium text-sm"
          >
            Ir para o login <Mail className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-md px-4 py-12">
        <div className="bg-card border border-border rounded-xl shadow-sm p-8">
          <h1 className="text-text-h1 font-bold text-text-primary mb-6">
            Criar conta
          </h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="registro-email" className="block text-text-primary text-sm font-medium mb-1">
                E-mail
              </label>
              <Input
                id="registro-email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                error={!isEmailValid && email.length > 0}
                required
                aria-describedby={!isEmailValid && email.length > 0 ? 'registro-email-error' : undefined}
              />
              {!isEmailValid && email.length > 0 && (
                <p id="registro-email-error" className="text-error text-xs mt-1">
                  Informe um e-mail válido.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="registro-senha" className="block text-text-primary text-sm font-medium mb-1">
                Senha
              </label>
              <Input
                id="registro-senha"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                error={password.length > 0 && !allCriteriaMet}
                required
                aria-describedby={password.length > 0 && !allCriteriaMet ? 'registro-senha-error' : undefined}
              />
            </div>

            <div>
              <label htmlFor="registro-confirmar-senha" className="block text-text-primary text-sm font-medium mb-1">
                Confirme a senha
              </label>
              <Input
                id="registro-confirmar-senha"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                error={confirmPassword.length > 0 && !passwordsMatch}
                required
                aria-describedby={confirmPassword.length > 0 && !passwordsMatch ? 'registro-confirmar-senha-error' : undefined}
              />
              {confirmPassword.length > 0 && !passwordsMatch && (
                <p id="registro-confirmar-senha-error" className="text-error text-xs mt-1">
                  As senhas não coincidem.
                </p>
              )}
            </div>

            <div className="space-y-2 pt-1">
              <p className="text-text-secondary text-xs font-medium uppercase tracking-wider mb-2">
                Requisitos da senha
              </p>
              {PASSWORD_CRITERIA.map((criterion) => {
                const met = criterion.test(password)
                return (
                  <div key={criterion.id} className="flex items-center gap-2">
                    <CheckCircle2
                      className={`w-4 h-4 ${met ? 'text-success' : 'text-text-muted'}`}
                      aria-hidden="true"
                    />
                    <span
                      className={`text-xs ${met ? 'text-text-primary' : 'text-text-muted'}`}
                    >
                      {criterion.label}
                    </span>
                  </div>
                )
              })}
            </div>

            {authError && (
              <div className="rounded-md bg-error/10 border border-error/20 p-4 mb-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-error shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-text-sm text-text-secondary">{authError}</p>
                  </div>
                </div>
              </div>
            )}
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              type="submit"
              disabled={!canSubmit}
              loading={isLoading}
            >
              Criar conta
            </Button>
          </form>

          <p className="mt-6 text-text-secondary text-sm text-center">
            Já tem conta?{' '}
            <Link
              to="/login"
              className="text-primary hover:text-primary-hover font-medium"
            >
              Faça login
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
