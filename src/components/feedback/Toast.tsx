import { AlertTriangle, CheckCircle2, Info } from 'lucide-react'
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'

type ToastTone = 'info' | 'success' | 'warning'
type ToastItem = { id: number; tone: ToastTone; message: string }
type ToastValue = { show: (tone: ToastTone, message: string) => void }

const ToastContext = createContext<ToastValue | null>(null)
const ICONS = { info: Info, success: CheckCircle2, warning: AlertTriangle }
const DURATION_MS = 5000

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])
  const show = useCallback((tone: ToastTone, message: string) => {
    const id = Date.now() + Math.random()
    setItems((prev) => [...prev, { id, tone, message }])
    window.setTimeout(() => setItems((prev) => prev.filter((i) => i.id !== id)), DURATION_MS)
  }, [])
  const value = useMemo(() => ({ show }), [show])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="fixed bottom-4 end-4 z-50 flex w-[22.5rem] max-w-[calc(100vw-2rem)] flex-col gap-2"
      >
        {items.map(({ id, tone, message }) => {
          const Icon = ICONS[tone]
          return (
            <div
              key={id}
              role="status"
              className="flex items-start gap-3 rounded-card border border-line bg-surface p-3 text-body text-fg shadow-dropdown"
            >
              <Icon size={20} aria-hidden className="mt-0.5 shrink-0 text-link" />
              <span>{message}</span>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast(): ToastValue {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside ToastProvider')
  return ctx
}
