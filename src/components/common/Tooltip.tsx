import type { ReactNode } from 'react'

/** Wrapper tooltip; works on disabled controls because it listens on the wrapper. */
export function Tooltip({ text, children }: { text: string; children: ReactNode }) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute start-1/2 top-full z-30 mt-1 hidden -translate-x-1/2 whitespace-nowrap rounded-card border border-line bg-surface px-2 py-1 text-caption text-fg shadow-dropdown group-focus-within:block group-hover:block rtl:translate-x-1/2"
      >
        {text}
      </span>
    </span>
  )
}
