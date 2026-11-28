import { SlidersHorizontal, X } from 'lucide-react'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { DATE_PRESETS, type FilterKey } from '../../config/filters'
import { useFilters } from '../../hooks/useFilters'
import { useFormat } from '../../hooks/useFormat'
import { Button } from '../common/Button'
import { SelectInput } from '../common/Fields'
import { Drawer } from '../overlays/Drawer'

const DEFAULT_PRESET = 'last30'
const urlKey = (key: FilterKey) => (key === 'dateRange' ? 'range' : key)
const DATE_INPUT =
  'h-10 rounded-control border border-line-strong bg-surface px-3 text-body text-fg focus-visible:ring-2 focus-visible:ring-focus'

function FilterControls({ filters }: { filters: readonly FilterKey[] }) {
  const { t } = useTranslation()
  const { filters: current, setFilter } = useFilters()
  const range = current.range ?? DEFAULT_PRESET
  return (
    <>
      {filters.includes('dateRange') && (
        <>
          <SelectInput
            label={t('filters.dateRange')}
            value={range}
            onChange={(e) => setFilter('range', e.target.value === DEFAULT_PRESET ? '' : e.target.value)}
          >
            {DATE_PRESETS.map((p) => (
              <option key={p} value={p}>
                {t(`filters.presets.${p}`)}
              </option>
            ))}
          </SelectInput>
          {range === 'custom' && (
            <>
              <div className="flex flex-col gap-1">
                <label htmlFor="f-from" className="text-label text-fg-secondary">
                  {t('filters.from')}
                </label>
                <input
                  id="f-from"
                  type="date"
                  value={current.from ?? ''}
                  onChange={(e) => setFilter('from', e.target.value)}
                  className={DATE_INPUT}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="f-to" className="text-label text-fg-secondary">
                  {t('filters.to')}
                </label>
                <input
                  id="f-to"
                  type="date"
                  value={current.to ?? ''}
                  onChange={(e) => setFilter('to', e.target.value)}
                  className={DATE_INPUT}
                />
              </div>
            </>
          )}
        </>
      )}
      {filters
        .filter((k) => k !== 'dateRange')
        .map((key) => (
          <SelectInput key={key} label={t(`filters.${key}`)} disabled value="" onChange={() => undefined}>
            <option value="">{t('filters.allOptions')}</option>
          </SelectInput>
        ))}
    </>
  )
}

/** One FilterBar for every page. State lives in the URL. Only the filters passed in are shown. */
export function FilterBar({ filters }: { filters: readonly FilterKey[] }) {
  const { t } = useTranslation()
  const f = useFormat()
  const { filters: current, setFilter, clearAll, activeKeys } = useFilters()
  const [drawer, setDrawer] = useState(false)
  if (filters.length === 0) return null

  const shown: string[] = filters.map(urlKey)
  const active = activeKeys.filter((k) => shown.includes(k))
  const waiting = filters.some((k) => k !== 'dateRange')
  const nameOf = (key: string) => t(`filters.${key === 'range' ? 'dateRange' : key}`, { defaultValue: key })
  const valueOf = (key: string) =>
    key === 'range' ? t(`filters.presets.${current.range}`, { defaultValue: current.range }) : current[key]

  return (
    <div className="sticky top-topbar z-10 -mx-1 mb-4 bg-bg px-1 py-2">
      <div className="rounded-card border border-line bg-surface p-4">
        <div className="flex flex-wrap items-end gap-3">
          <div className="hidden flex-wrap items-end gap-3 md:flex">
            <FilterControls filters={filters} />
          </div>
          <Button
            variant="secondary"
            icon={<SlidersHorizontal size={16} />}
            className="md:hidden"
            onClick={() => setDrawer(true)}
          >
            {t('actions.filters')}
          </Button>
          {active.length > 0 && (
            <div className="ms-auto flex items-center gap-3">
              <span className="text-caption text-fg-secondary">
                {t('filters.active', { count: f.number(active.length) })}
              </span>
              <Button variant="ghost" size="small" onClick={clearAll}>
                {t('actions.clearAll')}
              </Button>
            </div>
          )}
        </div>
        {waiting && <p className="mt-2 text-caption text-fg-muted">{t('filters.awaiting')}</p>}
        {active.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2">
            {active.map((key) => (
              <li
                key={key}
                className="inline-flex h-6 items-center gap-1 rounded-badge bg-info-bg px-2 text-label text-info-fg"
              >
                {nameOf(key)}: {valueOf(key)}
                <button
                  type="button"
                  aria-label={t('filters.remove', { name: nameOf(key) })}
                  onClick={() => setFilter(key, '')}
                  className="focus-visible:ring-2 focus-visible:ring-focus"
                >
                  <X size={14} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <Drawer
        open={drawer}
        onClose={() => setDrawer(false)}
        title={t('actions.filters')}
        footer={<Button onClick={() => setDrawer(false)}>{t('actions.confirm')}</Button>}
      >
        <div className="flex flex-col gap-4">
          <FilterControls filters={filters} />
        </div>
      </Drawer>
    </div>
  )
}
