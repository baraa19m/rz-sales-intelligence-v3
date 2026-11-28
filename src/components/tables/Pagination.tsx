import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useFormat } from '../../hooks/useFormat'
import { IconButton } from '../common/IconButton'

export const PAGE_SIZES = [10, 25, 50] as const

type Props = {
  pageIndex: number
  pageCount: number
  pageSize: number
  total: number
  onPageIndex: (index: number) => void
  onPageSize: (size: number) => void
}

export function Pagination({ pageIndex, pageCount, pageSize, total, onPageIndex, onPageSize }: Props) {
  const { t } = useTranslation()
  const f = useFormat()
  const pages = Math.max(pageCount, 1)
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-2 text-caption text-fg-secondary">
      <span>{t('table.results', { count: f.number(total) })}</span>
      <div className="flex items-center gap-2">
        <label className="flex items-center gap-2">
          <span>{t('table.rowsPerPage')}</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSize(Number(e.target.value))}
            className="h-8 rounded-control border border-line-strong bg-surface px-2 text-caption text-fg focus-visible:ring-2 focus-visible:ring-focus"
          >
            {PAGE_SIZES.map((n) => (
              <option key={n} value={n}>
                {f.number(n)}
              </option>
            ))}
          </select>
        </label>
        <span className="tabular-nums">
          {t('table.page', { page: f.number(pageIndex + 1), count: f.number(pages) })}
        </span>
        <IconButton
          label={t('table.previous')}
          disabled={pageIndex <= 0}
          onClick={() => onPageIndex(pageIndex - 1)}
          className="disabled:opacity-[.45]"
        >
          <ChevronLeft size={20} className="rtl:rotate-180" />
        </IconButton>
        <IconButton
          label={t('table.next')}
          disabled={pageIndex >= pages - 1}
          onClick={() => onPageIndex(pageIndex + 1)}
          className="disabled:opacity-[.45]"
        >
          <ChevronRight size={20} className="rtl:rotate-180" />
        </IconButton>
      </div>
    </div>
  )
}
