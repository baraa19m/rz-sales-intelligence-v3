import { Search } from 'lucide-react'
import { useId, type ReactNode, type SelectHTMLAttributes } from 'react'
import { useTranslation } from 'react-i18next'

const CONTROL =
  'h-10 w-full rounded-control border border-line-strong bg-surface px-3 text-body text-fg placeholder:text-fg-muted transition-colors duration-fast focus:border-focus focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 focus-visible:ring-offset-bg disabled:bg-surface-2 disabled:text-fg-muted [@media(pointer:coarse)]:h-11'

export function SearchInput({
  value,
  onChange,
  className = '',
}: {
  value: string
  onChange: (v: string) => void
  className?: string
}) {
  const { t } = useTranslation()
  return (
    <div className={`relative ${className}`}>
      <Search
        size={16}
        aria-hidden
        className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-fg-muted"
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={t('table.search')}
        placeholder={t('table.searchPlaceholder')}
        className={`${CONTROL} ps-9`}
      />
    </div>
  )
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & { label: string; hint?: string; children?: ReactNode }

/** Labelled select. Label sits above the field. */
export function SelectInput({ label, hint, children, className = '', ...rest }: SelectProps) {
  const id = useId()
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label htmlFor={id} className="text-label text-fg-secondary">
        {label}
      </label>
      <select id={id} className={CONTROL} {...rest}>
        {children}
      </select>
      {hint && <span className="text-caption text-fg-muted">{hint}</span>}
    </div>
  )
}

export function TextField({
  label,
  error,
  id,
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; id: string }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-label text-fg-secondary">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`${CONTROL} ${error ? 'border-danger-fg' : ''}`}
        {...rest}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="text-caption text-danger-fg">
          {error}
        </p>
      )}
    </div>
  )
}
