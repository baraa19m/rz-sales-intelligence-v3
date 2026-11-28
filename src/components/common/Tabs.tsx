import { useRef, type KeyboardEvent, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useLanguage } from '../../contexts/LanguageContext'

export type TabItem = { id: string; label: string }

/** The active tab lives in the URL (?tab=risk), so a view can be shared and restored. */
export function useUrlTab(ids: readonly string[], param = 'tab') {
  const [params, setParams] = useSearchParams()
  const raw = params.get(param)
  const value = raw && ids.includes(raw) ? raw : ids[0]
  const set = (id: string) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.set(param, id)
        return next
      },
      { replace: true },
    )
  return [value, set] as const
}

type Props = { tabs: readonly TabItem[]; value: string; onChange: (id: string) => void; label: string; param?: string }

export function Tabs({ tabs, value, onChange, label, param = 'tab' }: Props) {
  const { dir } = useLanguage()
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (e: KeyboardEvent, index: number) => {
    const forward = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight'
    const backward = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft'
    let next = -1
    if (e.key === forward) next = (index + 1) % tabs.length
    else if (e.key === backward) next = (index - 1 + tabs.length) % tabs.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = tabs.length - 1
    if (next < 0) return
    e.preventDefault()
    onChange(tabs[next].id)
    refs.current[next]?.focus()
  }

  return (
    <div role="tablist" aria-label={label} className="mb-4 flex overflow-x-auto border-b border-line">
      {tabs.map((tab, i) => {
        const active = tab.id === value
        return (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`${param}-tab-${tab.id}`}
            aria-selected={active}
            aria-controls={`${param}-panel-${tab.id}`}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`-mb-px h-11 shrink-0 whitespace-nowrap border-b-2 px-4 text-body transition-colors duration-base focus-visible:ring-2 focus-visible:ring-focus ${
              active ? 'border-brand-red font-bold text-fg' : 'border-transparent text-fg-secondary hover:text-fg'
            }`}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}

export function TabPanel({ id, param = 'tab', children }: { id: string; param?: string; children: ReactNode }) {
  return (
    <div role="tabpanel" id={`${param}-panel-${id}`} aria-labelledby={`${param}-tab-${id}`}>
      {children}
    </div>
  )
}
