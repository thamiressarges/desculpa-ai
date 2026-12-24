import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Copy, CheckCircle2, AlertCircle } from 'lucide-react'
import { Button } from '../components/Button'
import { Textarea } from '../components/Textarea'
import { Select } from '../components/Select'
import { Badge } from '../components/Badge'
import { showSuccess } from '../lib/toast'
import { useAuth } from '../contexts/AuthContext'
import { createClient } from '../lib/supabase'
import type { Category } from '../mocks/categories'
import type { Tone } from '../mocks/tones'

const supabase = createClient()

type GeneratorStatus = 'idle' | 'loading' | 'success' | 'error'

export function GeradorPage() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  const [situation, setSituation] = useState('')
  const [category, setCategory] = useState<Category>('Trabalho')
  const [tone, setTone] = useState<Tone>('Engraçado')
  const [status, setStatus] = useState<GeneratorStatus>('idle')
  const [generatedExcuse, setGeneratedExcuse] = useState<string>('')
  const [isSaved, setIsSaved] = useState(false)

  const maxLength = 500
  const remainingChars = maxLength - situation.length

  const handleGenerate = useCallback(async () => {
    if (!situation.trim()) return

    setStatus('loading')
    setIsSaved(false)

    try {
      const { data, error } = await supabase.functions.invoke(
        'generate-excuse',
        { body: { situation, category, tone } },
      )

      if (error || !data) {
        setStatus('error')
        return
      }

      const excuse = (data as { excuse?: string }).excuse
      if (!excuse) {
        setStatus('error')
        return
      }

      setGeneratedExcuse(excuse)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }, [situation, category, tone])

  const handleSave = useCallback(() => {
    setIsSaved(true)
    showSuccess('Desculpa salva com sucesso!')
  }, [])

  const handleRetry = useCallback(() => {
    setStatus('idle')
    setGeneratedExcuse('')
    setIsSaved(false)
  }, [])

  const canGenerate = situation.trim().length > 0 && status !== 'loading'
  const showGenerated = status === 'success' && generatedExcuse.length > 0

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-text-h1 font-bold text-text-primary mb-4">Acesso restrito</h1>
          <p className="text-text-secondary mb-6">Faça login para acessar o gerador de desculpas.</p>
          <Button
            variant="primary"
            size="lg"
            onClick={() => navigate('/login')}
          >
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
          <h1 className="text-text-h1 font-bold text-text-primary mb-6">
            Gerador de Desculpas
          </h1>
          <p className="text-text-secondary mb-8">
            Descreva a situação, escolha a categoria e o tom, e gere sua
            desculpa personalizada.
          </p>

          {status === 'error' && (
            <div
              className="rounded-md bg-error/10 border border-error/20 p-4 mb-6 flex items-start gap-3"
            >
              <AlertCircle className="w-5 h-5 text-error shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="text-sm font-medium text-error">Não foi possível gerar a desculpa</h3>
                <p className="text-text-sm text-text-secondary mt-1">
                  Tente novamente ou ajuste a situação informada. Seu texto foi mantido.
                </p>
                <button
                  onClick={handleRetry}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-primary-hover underline underline-offset-4"
                >
                  Tentar novamente
                </button>
              </div>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="gerador-situacao" className="block text-text-primary text-sm font-medium mb-1">
                Situação
              </label>
              <Textarea
                id="gerador-situacao"
                rows={4}
                maxLength={maxLength}
                value={situation}
                onChange={(event) => setSituation(event.target.value)}
                placeholder="O que aconteceu? Descreva o contexto..."
                error={status === 'error'}
                className="min-h-[120px]"
                aria-describedby="gerador-contador-caracteres"
              />
              <p id="gerador-contador-caracteres" className={`text-text-caption mt-1 ${remainingChars < 0 ? 'text-error' : 'text-text-muted'}`}>
                {remainingChars} caracteres restantes
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="gerador-categoria" className="block text-text-primary text-sm font-medium mb-1">
                  Categoria
                </label>
                <Select
                  id="gerador-categoria"
                  value={category}
                  onChange={(event) => setCategory(event.target.value as Category)}
                  error={status === 'error'}
                >
                  {['Trabalho', 'Família', 'Amigos'].map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </Select>
                <Badge variant="primary" className="mt-2 inline-block">
                  {category}
                </Badge>
              </div>
              <div>
                <label htmlFor="gerador-tom" className="block text-text-primary text-sm font-medium mb-1">
                  Tom
                </label>
                <Select
                  id="gerador-tom"
                  value={tone}
                  onChange={(event) => setTone(event.target.value as Tone)}
                  error={status === 'error'}
                >
                  {['Engraçado', 'Sério', 'Triste'].map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </Select>
                <Badge variant="primary" className="mt-2 inline-block">
                  {tone}
                </Badge>
              </div>
            </div>

            <Button
              variant="primary"
              size="lg"
              className="w-full"
              disabled={!canGenerate}
              loading={status === 'loading'}
              onClick={handleGenerate}
            >
              {status === 'loading' ? 'Gerando...' : 'Gerar desculpa'}
            </Button>

            {showGenerated && (
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Copy className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-text-h4 font-semibold text-text-primary mb-1">
                      Sua desculpa
                    </h3>
                    <p className="text-text-body text-text-primary whitespace-pre-wrap break-words">
                      {generatedExcuse}
                    </p>
                  </div>
                </div>

                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled={isSaved}
                  onClick={handleSave}
                >
                  {isSaved ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 mr-2" aria-hidden="true" />
                      Salvo
                    </>
                  ) : (
                    'Salvar desculpa'
                  )}
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
