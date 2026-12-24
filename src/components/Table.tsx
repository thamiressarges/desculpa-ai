import { clsx } from 'clsx'
import { Inbox } from 'lucide-react'

type TableSize = 'sm' | 'md'

export interface TableColumn {
  key: string
  label: string
  align?: 'left' | 'right'
}

interface TableProps<T extends Record<string, unknown>> {
  columns: TableColumn[]
  data: T[]
  size?: TableSize
  rowActions?: (row: T) => React.ReactNode
  emptyState?: React.ReactNode
  className?: string
}

const cellPadding: Record<TableSize, string> = {
  sm: 'p-3',
  md: 'p-4',
}

export function Table<T extends Record<string, unknown>>({
  columns,
  data,
  size = 'md',
  rowActions,
  emptyState,
  className,
}: TableProps<T>) {
  const hasData = data.length > 0
  const colSpan = columns.length + (rowActions ? 1 : 0)

  return (
    <div
      className={clsx(
        'rounded-md border border-border bg-background shadow-sm overflow-x-auto sm:overflow-visible',
        className,
      )}
    >
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-border">
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={clsx(
                  cellPadding[size],
                  'border-b border-border text-text-muted text-[12px] font-semibold uppercase tracking-tight',
                  col.align === 'right' ? 'text-right' : 'text-left',
                )}
              >
                {col.label}
              </th>
            ))}
            {rowActions && (
              <th scope="col" className={clsx(cellPadding[size], 'border-b border-border text-right')}>
                Ações
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {hasData ? (
            data.map((row, i) => (
              <tr
                key={String(row.id ?? i)}
                className={clsx(
                  i % 2 === 1 ? 'bg-background-secondary' : '',
                  'border-b border-border hover:bg-background-secondary transition-colors',
                )}
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={clsx(
                      cellPadding[size],
                      'border-b border-border text-text-primary text-sm',
                      col.align === 'right' ? 'text-right' : 'text-left',
                    )}
                  >
                    {String(row[col.key])}
                  </td>
                ))}
                {rowActions && (
                  <td className={clsx(cellPadding[size], 'border-b border-border text-right')}>
                    {rowActions(row)}
                  </td>
                )}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={colSpan}
                className={clsx(cellPadding[size], 'text-center py-10')}
              >
                {emptyState || (
                  <div className="flex flex-col items-center justify-center gap-3">
                    <Inbox className="w-12 h-12 text-text-muted" aria-hidden="true" />
                    <h3 className="text-text-primary text-lg font-semibold">
                      Nenhum registro encontrado
                    </h3>
                    <p className="text-text-sm text-text-muted">
                      Não há itens para exibir no momento.
                    </p>
                  </div>
                )}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
