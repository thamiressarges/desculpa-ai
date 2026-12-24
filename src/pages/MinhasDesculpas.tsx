import { Link } from 'react-router-dom'
import { Button } from '../components/Button'

export function MinhasDesculpasPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-4xl px-4 py-12">
        <div className="bg-card border border-border rounded-xl shadow-sm p-8">
          <h1 className="text-text-h1 font-bold text-text-primary mb-6">Minhas Desculpas</h1>
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <span className="w-12 h-12 rounded-full bg-background-secondary flex items-center justify-center mx-auto mb-4 text-text-muted">
              📭
            </span>
            <h3 className="text-text-h3 font-semibold text-text-primary mb-2">Nenhuma desculpa salva</h3>
            <p className="text-text-secondary text-sm mb-6">
              Gere sua primeira desculpa e salve-a para acessar aqui a qualquer momento.
            </p>
            <Link to="/gerador" className="inline-flex items-center gap-2">
              <Button variant="primary" size="md">
                Ir para o Gerador
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
