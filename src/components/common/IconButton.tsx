import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { label: string; children: ReactNode }

/** Icon-only control. Always has an accessible name. */
export function IconButton({ label, children, className = '', ...rest }: Props) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`inline-flex h-10 min-w-10 items-center justify-center rounded-control text-fg-secondary transition-colors duration-fast hover:bg-surface-2 focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg [@media(pointer:coarse)]:h-11 [@media(pointer:coarse)]:min-w-11 ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}
