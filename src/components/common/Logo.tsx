import { useState } from 'react'

const LOGO_SRC = '/assets/rz-logo.png'

/** Uses the logo file supplied by RZ (public/assets/rz-logo.png). Falls back to a text mark if the file is missing. */
export function Logo({ height = 32, mark = false }: { height?: number; mark?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <span
        className="inline-flex items-center justify-center rounded-card bg-brand-red font-bold italic text-white"
        style={{ height, minWidth: height }}
        aria-label="RZ"
      >
        RZ
      </span>
    )
  }
  return (
    <img
      src={LOGO_SRC}
      alt="RZ"
      style={{ height }}
      className={mark ? 'object-cover object-start' : ''}
      onError={() => setFailed(true)}
    />
  )
}
