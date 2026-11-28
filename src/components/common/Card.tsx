import type { ReactNode } from 'react'

type Props = { title?: string; action?: ReactNode; large?: boolean; className?: string; children: ReactNode }

/** Every block on a page is a Card: surface, 1px border, 8px radius, title row, optional action. */
export function Card({ title, action, large = false, className = '', children }: Props) {
  return (
    <section className={`rounded-card border border-line bg-surface ${large ? 'p-6' : 'p-4'} ${className}`}>
      {(title || action) && (
        <header className="mb-4 flex items-center justify-between gap-4">
          {title && <h2 className="text-card-title text-fg">{title}</h2>}
          {action}
        </header>
      )}
      {children}
    </section>
  )
}
