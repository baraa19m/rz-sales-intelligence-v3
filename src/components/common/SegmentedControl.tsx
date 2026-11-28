type Option = { id: string; label: string }

export function SegmentedControl({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly Option[]
  value: string
  onChange: (id: string) => void
  label: string
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-control border border-line-strong p-0.5">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={o.id === value}
          onClick={() => onChange(o.id)}
          className={`h-8 rounded-badge px-3 text-body font-bold transition-colors duration-fast focus-visible:ring-2 focus-visible:ring-focus [@media(pointer:coarse)]:h-10 ${
            o.id === value ? 'bg-primary text-primary-fg' : 'text-fg-secondary hover:bg-surface-2'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
