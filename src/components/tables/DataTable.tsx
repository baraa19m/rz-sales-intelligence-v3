import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from '@tanstack/react-table'
import { ArrowDown, ArrowUp, ArrowUpDown, Columns3 } from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Card } from '../common/Card'
import { SearchInput } from '../common/Fields'
import { EmptyState, ErrorState, SkeletonLoader } from '../feedback/states'
import { Pagination } from './Pagination'

export type ColumnSpec<T> = {
  id: string
  header: string
  numeric?: boolean
  sortable?: boolean
  render?: (row: T) => ReactNode
}

type Props<T extends object> = {
  title?: string
  actions?: ReactNode
  columns: ColumnSpec<T>[]
  data?: T[]
  status?: 'ready' | 'loading' | 'error'
  onRetry?: () => void
  onRowClick?: (row: T) => void
}

/** Search, sorting, pagination (10/25/50), column visibility, sticky header and shared states. */
export function DataTable<T extends object>({
  title,
  actions,
  columns,
  data = [],
  status = 'ready',
  onRetry,
  onRowClick,
}: Props<T>) {
  const { t } = useTranslation()
  const [sorting, setSorting] = useState<SortingState>([])
  const [globalFilter, setGlobalFilter] = useState('')

  const defs = useMemo<ColumnDef<T>[]>(
    () =>
      columns.map((c) => ({
        id: c.id,
        header: c.header,
        enableSorting: c.sortable ?? true,
        accessorFn: (row) => (row as Record<string, unknown>)[c.id],
        cell: ({ row, getValue }) => (c.render ? c.render(row.original) : ((getValue() as ReactNode) ?? '—')),
      })),
    [columns],
  )
  const numericIds = useMemo(() => new Set(columns.filter((c) => c.numeric).map((c) => c.id)), [columns])

  const table = useReactTable({
    data,
    columns: defs,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })
  const rows = table.getRowModel().rows
  const align = (id: string) => (numericIds.has(id) ? 'text-end' : 'text-start')

  return (
    <Card className="!p-0">
      {title && <h2 className="px-4 pt-4 text-card-title text-fg">{title}</h2>}
      <div className="flex flex-wrap items-center gap-2 p-4">
        <SearchInput value={globalFilter} onChange={setGlobalFilter} className="w-full sm:w-72" />
        <div className="ms-auto flex items-center gap-2">
          {actions}
          <details className="relative">
            <summary className="inline-flex h-10 cursor-pointer list-none items-center gap-2 rounded-control border border-line-strong bg-surface px-3 text-body font-bold text-link hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-focus [@media(pointer:coarse)]:h-11">
              <Columns3 size={16} aria-hidden />
              {t('actions.columns')}
            </summary>
            <div className="absolute end-0 z-20 mt-1 min-w-48 rounded-card border border-line bg-surface p-2 shadow-dropdown">
              {table.getAllLeafColumns().map((col) => (
                <label key={col.id} className="flex items-center gap-2 px-2 py-1 text-body">
                  <input type="checkbox" checked={col.getIsVisible()} onChange={col.getToggleVisibilityHandler()} />
                  {String(col.columnDef.header)}
                </label>
              ))}
            </div>
          </details>
        </div>
      </div>

      <div className="max-h-[32rem] overflow-auto border-t border-line">
        <table className="w-full border-collapse text-body tabular-nums">
          <thead>
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id}>
                {group.headers.map((h) => {
                  const sorted = h.column.getIsSorted()
                  const SortIcon = sorted === 'asc' ? ArrowUp : sorted === 'desc' ? ArrowDown : ArrowUpDown
                  return (
                    <th
                      key={h.id}
                      scope="col"
                      aria-sort={sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : 'none'}
                      className={`sticky top-0 z-10 h-10 whitespace-nowrap bg-surface-2 px-4 text-label text-fg-secondary ${align(h.column.id)}`}
                    >
                      {h.column.getCanSort() ? (
                        <button
                          type="button"
                          onClick={h.column.getToggleSortingHandler()}
                          aria-label={t('table.sortBy', { column: String(h.column.columnDef.header) })}
                          className="inline-flex items-center gap-1 focus-visible:ring-2 focus-visible:ring-focus"
                        >
                          {flexRender(h.column.columnDef.header, h.getContext())}
                          <SortIcon size={14} aria-hidden />
                        </button>
                      ) : (
                        flexRender(h.column.columnDef.header, h.getContext())
                      )}
                    </th>
                  )
                })}
              </tr>
            ))}
          </thead>
          {status === 'ready' && rows.length > 0 && (
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.id}
                  onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                  className={`h-12 border-t border-line hover:bg-surface-2 ${onRowClick ? 'cursor-pointer' : ''}`}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className={`px-4 ${align(cell.column.id)}`}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          )}
        </table>
        {status === 'loading' && (
          <div className="p-4">
            <SkeletonLoader lines={4} />
          </div>
        )}
        {status === 'error' && <ErrorState onRetry={onRetry} />}
        {status === 'ready' && rows.length === 0 && <EmptyState />}
      </div>

      <Pagination
        pageIndex={table.getState().pagination.pageIndex}
        pageCount={table.getPageCount()}
        pageSize={table.getState().pagination.pageSize}
        total={table.getFilteredRowModel().rows.length}
        onPageIndex={table.setPageIndex}
        onPageSize={table.setPageSize}
      />
    </Card>
  )
}
