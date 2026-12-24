import { useCallback, useEffect, useState } from 'react'
import { Copy, Delete, RefreshCw } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { Table } from '../components/Table'
import { Modal } from '../components/Modal'
import { Skeleton } from '../components/Skeleton'
import { showError, showSuccess } from '../lib/toast'
import { useMockAuth } from '../contexts/MockAuthContext'
import { getExcusesByUser } from '../mocks/excuses'
import type { Excuse } from '../mocks/excuses'

function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

export function MinhasDesculpasPage() {
  const { user, isAuthenticated, isLoading: authLoading } = useMockAuth()
  const navigate = useNavigate()

  const [excuses, setExcuses] = useState<Excuse[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [excuseToDelete, setExcuseToDelete] = useState<Excuse | null>(null)

  const columns = [
    { key: 'situation', label: 'Situação', align: 'left' as const },
    { key: 'category', label: 'Categoria', align: 'left' as const },
    { key: 'tone', label: 'Tom', align: 'left' as const },
    { key: 'excuse_text', label: 'Desculpa', align: 'left' as const },
    { key: 'created_at', label: 'Data', align: 'right' as const },
  ]

  const handleCopy = useCallback(async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      showSuccess('Texto copiado para a área de transferência')
    } catch {
      showError('Não foi possível copiar o texto')
    }
  }, [])

  const handleDeleteClick = useCallback((excuse: Excuse) => {
    setExcuseToDelete(excuse)
    setModalOpen(true)
  }, [])

  const handleConfirmDelete = useCallback(() => {
    if (!excuseToDelete) return
    setDeletingId(excuseToDelete.id)
    setTimeout(() => {
      setExcuses((prev) => prev.filter((e) => e.id !== excuseToDelete.id))
      setDeletingId(null)
      setModalOpen(false)
      setExcuseToDelete(null)
      showSuccess('Desculpa excluída com sucesso!')
    }, 600)
  }, [excuseToDelete])

  const handleRetry = useCallback(() => {
    setError(false)
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      if (user) {
        setExcuses(getExcusesByUser(user.id))
      }
    }, 600)
  }, [user])

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
    if (authLoading || !user) return

    const timer = setTimeout(() => {
      setExcuses(getExcusesByUser(user.id))
      setLoading(false)
    }, 800)

    return () => clearTimeout(timer)
  }, [isAuthenticated, authLoading, user, navigate])

  if (!isAuthenticated || authLoading || !user) {
    return null
  }

  const hasData = excuses.length > 0

  return (
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-4xl px-4 py-12">
        <div className="mb-8">
          <h1 className="text-text-h1 font-bold text-text-primary mb-2">
            Minhas Desculpas
          </h1>
          <p className="text-text-secondary text-text-body-sm">
            Gerencie suas desculpas salvas. Copie ou exclua qualquer registro a
            qualquer momento.
          </p>
        </div>

        {loading ? (
          <div className="bg-card border border-border rounded-xl shadow-sm p-8">
            <div className="space-y-4">
              <Skeleton variant="text" className="w-3/4" />
              <Skeleton variant="text" className="w-1/2" />
              <div className="grid grid-cols-6 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Skeleton key={i} variant="text" />
                ))}
              </div>
            </div>
          </div>
        ) : error ? (
          <div className="bg-card border border-border rounded-xl shadow-sm p-8 text-center py-20">
            <RefreshCw
              className="w-10 h-10 text-error mx-auto mb-4 animate-spin"
              aria-hidden="true"
            />
            <h2 className="text-text-h3 font-semibold text-text-primary mb-2">
              Erro ao carregar desculpas
            </h2>
            <p className="text-text-secondary mb-6">
              Não foi possível carregar suas desculpas. Tente novamente.
            </p>
            <Button variant="primary" size="md" onClick={handleRetry}>
              Tentar novamente
            </Button>
          </div>
        ) : hasData ? (
          <Table
            columns={columns}
            data={excuses.map((e) => ({
              ...e,
              created_at: formatDate(e.created_at),
            }))}
            size="md"
            rowActions={(row) => {
              const excuse = row as Excuse
              return (
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopy(excuse.excuse_text)}
                    aria-label="Copiar desculpa"
                    disabled={deletingId === excuse.id}
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDeleteClick(excuse)}
                    aria-label="Excluir desculpa"
                    disabled={deletingId === excuse.id}
                  >
                    <Delete className="w-4 h-4" aria-hidden="true" />
                  </Button>
                </div>
              )
            }}
          />
        ) : (
          <div className="bg-card border border-border rounded-xl shadow-sm p-8 text-center py-20">
            <div className="w-16 h-16 rounded-full bg-background-secondary flex items-center justify-center mx-auto mb-6 text-text-muted">
              <Copy className="w-8 h-8" aria-hidden="true" />
            </div>
            <h3 className="text-text-h3 font-semibold text-text-primary mb-2">
              Nenhuma desculpa salva
            </h3>
            <p className="text-text-secondary text-text-body-sm mb-8">
              Gere sua primeira desculpa e salve-a para acessar aqui a qualquer
              momento.
            </p>
            <a
              href="/gerador"
              onClick={(event) => {
                event.preventDefault()
                navigate('/gerador')
              }}
            >
              <Button variant="primary" size="md">
                Ir para o Gerador
              </Button>
            </a>
          </div>
        )}

        <Modal
          isOpen={modalOpen}
          onClose={() => {
            setModalOpen(false)
            setExcuseToDelete(null)
            setDeletingId(null)
          }}
          title="Excluir desculpa"
          destructive
        >
          <p className="text-text-secondary">
            Tem certeza de que deseja excluir esta desculpa? Esta ação não pode
            ser desfeita.
          </p>
          <div className="flex justify-end gap-3 pt-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setModalOpen(false)
                setExcuseToDelete(null)
                setDeletingId(null)
              }}
              disabled={deletingId === excuseToDelete?.id}
            >
              Cancelar
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={handleConfirmDelete}
              disabled={deletingId === excuseToDelete?.id}
              loading={deletingId === excuseToDelete?.id}
            >
              Excluir
            </Button>
          </div>
        </Modal>
      </main>
    </div>
  )
}
