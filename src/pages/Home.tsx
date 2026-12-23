import { MessageCircle, Zap, Clock, ShieldCheck } from 'lucide-react'

function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between">
          <span className="flex items-center gap-2 text-xl font-semibold tracking-tight">
            <div className="bg-indigo-600 text-white rounded-md p-[6px] flex items-center justify-center">
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </div>
            DesculpaAI
          </span>
          <nav className="flex items-center gap-3">
            <a href="/login" className="text-xs font-medium text-gray-700 border border-gray-500 hover:border-primary hover:text-primary transition-colors px-2 py-1 rounded-md">Entrar</a>
            <a href="/registro" className="bg-primary border-primary text-white text-xs font-medium px-3 py-1.5 rounded-md hover:bg-primary-hover transition-colors">Criar conta</a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-12">
        {/* Hero */}
        <section className="mb-24 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" aria-hidden="true" />
            Gerador de desculpas via IA
          </div>
          <h1 className="text-4xl font-bold text-text-primary mb-6">Desculpas convincentes em segundos</h1>
          <p className="text-text-secondary mb-8 max-w-2xl mx-auto text-lg">
            Crie desculpas criativas, contextuais e convincentes para qualquer situação com a ajuda da IA.
          </p>
          <button className="bg-primary text-white px-8 py-4 text-lg font-medium rounded-md hover:bg-primary-hover transition-colors">Começar grátis</button>
        </section>

        {/* Como funciona */}
        <section className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-text-primary mb-3">Como funciona</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">Gere sua desculpa em três passos simples.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6 rounded-lg border border-border bg-background">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
                <Zap className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-text-primary mb-2">Informe a situação</h3>
              <p className="text-text-secondary text-sm">Descreva o contexto e quem precisa ouvir a desculpa.</p>
            </div>
            <div className="text-center p-6 rounded-lg border border-border bg-background">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
                <Clock className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-text-primary mb-2">A IA gera a desculpa</h3>
              <p className="text-text-secondary text-sm">Receba opções criativas e contextuais em segundos.</p>
            </div>
            <div className="text-center p-6 rounded-lg border border-border bg-background">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
                <ShieldCheck className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-text-primary mb-2">Copie e use</h3>
              <p className="text-text-secondary text-sm">Escolha a melhor opção e copie para usar onde quiser.</p>
            </div>
          </div>
        </section>

        {/* Principais Recursos */}
        <section className="mb-12">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-text-primary mb-3">Principais recursos</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">Tudo o que você precisa para desculpas perfeitas.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="p-6 rounded-lg border border-border bg-background">
              <h3 className="text-lg font-bold text-text-primary mb-2">Múltiplos contextos</h3>
              <p className="text-text-sm text-text-muted">Trabalho, relacionamento, família, amigos e mais.</p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-background">
              <h3 className="text-lg font-bold text-text-primary mb-2">Tom personalizável</h3>
              <p className="text-text-sm text-text-muted">Formal, descontraída, engraçada ou séria.</p>
            </div>
            <div className="p-6 rounded-lg border border-border bg-background">
              <h3 className="text-lg font-bold text-text-primary mb-2">Histórico salvo</h3>
              <p className="text-text-sm text-text-muted">Acesse suas desculpas geradas a qualquer momento.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background py-6 px-4">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-text-muted text-caption">
            © 2026 DesculpaAI. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default Home
