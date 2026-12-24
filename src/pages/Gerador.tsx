import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Copy, CheckCircle2, AlertCircle } from 'lucide-react'
import { Button } from '../components/Button'
import { Select } from '../components/Select'
import { Textarea } from '../components/Textarea'
import { showSuccess, showError } from '../lib/toast'
import type { Category } from '../mocks/categories'
import type { Tone } from '../mocks/tones'
import { useMockAuth } from '../contexts/MockAuthContext'

const SITUATION_MAX_LENGTH = 500

const MOCK_EXCUSES: Record<`${Category}-${Tone}`, string> = {
  'Trabalho-Sério': 'Prezados, peço sinceras desculpas pelo atraso na entrega do relatório. Um imprevisto doméstico demandou minha atenção imediata nesta manhã, o que impossibilitou a conclusão dentro do prazo combinado. Estou finalizando o documento e o enviarei ainda hoje. Agradeço a compreensão.',
  'Trabalho-Engraçado': 'O relatório decidiu tirar férias inesperadas e só voltou agora, justo a tempo da entrega. Peço desculpas pelo transtorno e já estou enviando o documento finalizado.',
  'Trabalho-Triste': 'Sinto muito por não ter conseguido entregar o relatório dentro do prazo. Circunstâncias além do meu controle me impediram de concluí-lo a tempo. Peço desculpas pelo transtorno causado.',
  'Família-Sério': 'Família, sinto muito por não poder comparecer ao jantar de hoje. Não me sinto bem e não queria colocar a saúde de ninguém em risco. Meus pensamentos estarão com vocês à mesa.',
  'Família-Engraçado': 'Meu cachorro comeu o convite do jantar e, com ele, a minha lembrança da data. Desculpem a ausência e a próxima refeição é por minha conta.',
  'Família-Triste': 'Sinto profundamente por não poder estar presente no almoço de hoje. Não me sinto bem e não queria colocar ninguém em risco. Tenho saudades de todos.',
  'Amigos-Sério': 'Meu amigo, peço desculpas por não ter cumprido o que lhe prometi. Não foi por falta de vontade, mas por circunstâncias que escaparam ao meu controle. Conte comigo para fazer valer.',
  'Amigos-Engraçado': 'Pessoal, peço desculpas por ter sumido do encontro. Meu celular decidiu tirar férias inesperadas e ficou sem bateria exatamente quando eu precisava avisar. A próxima rodada é por minha conta.',
  'Amigos-Triste': 'Sinto muito por não ter podido comparecer ao encontro. Meus pensamentos estão com vocês e espero nos ver em breve para compensar esse momento.',
}

function getMockExcuse(category: Category, tone: Tone): string {
  return MOCK_EXCUSES[`${category}-${tone}`]
}

export function GeradorPage() {
  const { isAuthenticated } = useMockAuth()
  const navigate = useNavigate()

  const [situation, setSituation] = useState('')
  const [category, setCategory] = useState<Category>('Trabalho')
  const [tone, setTone] = useState<Tone>('Sério')
  const [generatedExcuse, setGeneratedExcuse] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [saved, setSaved] = useState(false)

  const remainingChars = SITUATION_MAX_LENGTH - situation.length
  const canGenerate = situation.trim().length > 0 && !loading && !saved

  const handleGenerate = useCallback(async () => {
    setLoading(true)
    setError(false)
    setGeneratedExcuse(null)
    setSaved(false)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    if (Math.random() < 0.2) {
      setLoading(false)
      setError(true)
      return
    }

    setGeneratedExcuse(getMockExcuse(category, tone))
    setLoading(false)
  }, [category, tone])

  const handleSave = useCallback(() => {
    if (!generatedExcuse || saved) return
    setSaved(true)
    showSuccess('Desculpa salva com sucesso!')
  }, [generatedExcuse, saved])

  const handleCopy = useCallback(() => {
    if (!generatedExcuse) return
    navigator.clipboard
      .writeText(generatedExcuse)
      .then(() => showSuccess('Texto copiado para a área de transferência'))
      .catch(() => showError('Não foi possível copiar o texto.'))
  }, [generatedExcuse])

  const handleRegenerate = useCallback(() => {
    setGeneratedExcuse(null)
    setError(false)
    setSaved(false)
  }, [])

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-text-h1 font-bold text-text-primary mb-4">Acesso restrito</h1>
          <p className="text-text-secondary mb-6">Faça login para acessar o gerador de desculpas.</p>
          <Button variant="primary" size="lg" onClick={() => navigate('/login')}>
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

          <form onSubmit={(event) => event.preventDefault()} className="space-y-6">
            <div>
              <label className="block text-text-primary text-sm font-medium mb-1">Situação</label>
              <Textarea
                size="md"
                value={situation}
                onChange={(event) => setSituation(event.target.value)}
                placeholder="O que aconteceu? Descreva o contexto..."
                rows={4}
                className={remainingChars < 0 ? 'border-error focus-visible:ring-error focus-visible:ring-opacity-20' : undefined}
              />
              <div className="flex justify-end mt-1">
                <span className={`text-text-caption ${remainingChars < 0 ? 'text-error' : 'text-text-muted'}`}>
                  {remainingChars} caracteres restantes
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-text-primary text-sm font-medium mb-1">Categoria</label>
                <Select size="md" value={category} onChange={(event) => setCategory(event.target.value as Category)}>
                  <option value="Trabalho">Trabalho</option>
                  <option value="Família">Família</option>
                  <option value="Amigos">Amigos</option>
                </Select>
              </div>
              <div>
                <label className="block text-text-primary text-sm font-medium mb-1">Tom</label>
                <Select size="md" value={tone} onChange={(event) => setTone(event.target.value as Tone)}>
                  <option value="Engraçado">Engraçado</option>
                  <option value="Sério">Sério</option>
                  <option value="Triste">Triste</option>
                </Select>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button variant="primary" size="lg" className="w-full sm:w-auto" onClick={handleGenerate} disabled={!canGenerate} loading={loading}>
                Gerar desculpa
              </Button>
              {generatedExcuse && !saved && (
                <Button variant="secondary" size="lg" className="w-full sm:w-auto" onClick={handleSave} disabled={loading}>
                  Salvar desculpa
                </Button>
              )}
              {saved && (
                <Button variant="ghost" size="lg" className="w-full sm:w-auto" onClick={handleRegenerate} disabled={loading}>
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  Salvo
                </Button>
              )}
            </div>

            {error && (
              <div className="rounded-md bg-error/10 border border-error/20 p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-error shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-medium text-error">Não foi possível gerar a desculpa</h3>
                    <p className="text-text-sm text-text-secondary mt-1">
                      O serviço está sobrecarregado. Tente novamente em alguns instantes. Sua situação foi preservada.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {generatedExcuse && !error && !saved && (
              <div className="rounded-lg border border-border bg-background-secondary p-6">
                <div className="flex items-start gap-3 mb-4">
                  <Copy className="w-5 h-5 text-text-secondary shrink-0" aria-hidden="true" />
                  <div>
                    <h3 className="text-text-h4 font-semibold text-text-primary mb-1">Sua desculpa</h3>
                    <p className="text-text-sm text-text-muted">Copie e use onde precisar</p>
                  </div>
                </div>
                <p className="text-text-body text-text-primary whitespace-pre-wrap break-words">{generatedExcuse}</p>
                <Button variant="ghost" size="sm" className="mt-4" onClick={handleCopy} aria-label="Copiar texto da desculpa">
                  Copiar texto
                </Button>
              </div>
            )}
          </form>
        </div>
      </main>
    </div>
  )
}
