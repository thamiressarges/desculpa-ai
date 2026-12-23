import { useMockAuth } from '../contexts/MockAuthContext'
import { Button } from '../components/Button'

export function GeradorPage() {
  const { signIn, isAuthenticated } = useMockAuth()

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-text-h1 font-bold text-text-primary mb-4">Acesso restrito</h1>
          <p className="text-text-secondary mb-6">Faça login para acessar o gerador de desculpas.</p>
          <Button variant="primary" size="lg" onClick={signIn}>
            Entrar
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-2xl px-4 py-12">
        <div className="bg-card border border-border rounded-xl shadow-sm p-8">
          <h1 className="text-text-h1 font-bold text-text-primary mb-6">Gerador de Desculpas</h1>
          <p className="text-text-secondary mb-8">
            Descreva a situação, escolha a categoria e o tom, e gere sua desculpa personalizada.
          </p>
          <div className="space-y-4">
            <div>
              <label className="block text-text-primary text-sm font-medium mb-1">Situação</label>
              <textarea
                rows={4}
                className="w-full min-h-[120px] px-4 py-2.5 text-sm rounded-md border border-border bg-background text-text-primary placeholder:text-text-muted outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-opacity-20 resize-y"
                placeholder="O que aconteceu? Descreva o contexto..."
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-text-primary text-sm font-medium mb-1">Categoria</label>
                <select className="w-full h-[44px] px-4 py-2.5 text-sm rounded-md border border-border bg-background text-text-primary outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-opacity-20 appearance-none">
                  <option>Trabalho</option>
                  <option>Família</option>
                  <option>Amigos</option>
                </select>
              </div>
              <div>
                <label className="block text-text-primary text-sm font-medium mb-1">Tom</label>
                <select className="w-full h-[44px] px-4 py-2.5 text-sm rounded-md border border-border bg-background text-text-primary outline-none focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-opacity-20 appearance-none">
                  <option>Engraçado</option>
                  <option>Sério</option>
                  <option>Triste</option>
                </select>
              </div>
            </div>
            <Button variant="primary" size="lg" className="w-full">
              Gerar desculpa
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
