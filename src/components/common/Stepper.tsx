export type Step = { id: string; label: string }

export function Stepper({
  steps,
  current,
  onSelect,
  label,
}: {
  steps: readonly Step[]
  current: string
  onSelect: (id: string) => void
  label: string
}) {
  return (
    <nav aria-label={label} className="mb-4">
      <ol className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {steps.map((s, i) => {
          const active = s.id === current
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => onSelect(s.id)}
                aria-current={active ? 'step' : undefined}
                className={`flex h-11 w-full items-center gap-2 rounded-control border px-3 text-body focus-visible:ring-2 focus-visible:ring-focus ${
                  active
                    ? 'border-brand-red bg-brand-tint font-bold text-fg'
                    : 'border-line-strong bg-surface text-fg-secondary hover:bg-surface-2'
                }`}
              >
                <span className="tabular-nums">
                  {new Intl.NumberFormat(document.documentElement.lang === 'ar' ? 'ar-JO-u-nu-arab' : 'en-US').format(
                    i + 1,
                  )}
                </span>
                <span className="truncate">{s.label}</span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
