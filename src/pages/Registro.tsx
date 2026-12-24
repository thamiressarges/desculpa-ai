import { Link } from 'react-router-dom'
import { Button } from '../components/Button'

export function RegistroPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-md px-4 py-12">
        <div className="bg-card border border-border rounded-xl shadow-sm p-8">
          <h1 className="text-text-h1 font-bold text-text-primary mb-6">Criar conta</h1>
          <form className="space-y-4">
            <div>
              <label className="block text-text-primary text-sm font-medium mb-1">E-mail</label>
              <input
                type="email"
                className="w-full h-[44px] px-4 py-2.5 text-sm rounded-md border border-border bg-background text-text-primary placeholder:text-text-muted outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-opacity-20"
                placeholder="seu@email.com"
              />
            </div>
            <div>
              <label className="block text-text-primary text-sm font-medium mb-1">Senha</label>
              <input
                type="password"
                className="w-full h-[44px] px-4 py-2.5 text-sm rounded-md border border-border bg-background text-text-primary placeholder:text-text-muted outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-opacity-20"
                placeholder="••••••••"
              />
            </div>
            <div>
              <label className="block text-text-primary text-sm font-medium mb-1">Confirme a senha</label>
              <input
                type="password"
                className="w-full h-[44px] px-4 py-2.5 text-sm rounded-md border border-border bg-background text-text-primary placeholder:text-text-muted outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-opacity-20"
                placeholder="••••••••"
              />
            </div>
            <Button variant="primary" size="lg" className="w-full" disabled>
              Criar conta
            </Button>
          </form>
          <p className="mt-4 text-text-secondary text-sm text-center">
            Já tem conta?{' '}
            <Link to="/login" className="text-primary hover:text-primary-hover font-medium">
              Faça login
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
