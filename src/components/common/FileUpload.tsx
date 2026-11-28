import { UploadCloud } from 'lucide-react'
import { useRef, useState, type DragEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useFormat } from '../../hooks/useFormat'
import { Button } from './Button'

/** Drag and drop or picker. Shows only real metadata of the local file; nothing is read or uploaded. */
export function FileUpload({ file, onChange }: { file: File | null; onChange: (file: File | null) => void }) {
  const { t } = useTranslation('admin')
  const { t: tc } = useTranslation()
  const f = useFormat()
  const input = useRef<HTMLInputElement>(null)
  const [over, setOver] = useState(false)

  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setOver(false)
    onChange(e.dataTransfer.files[0] ?? null)
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setOver(true)
        }}
        onDragLeave={() => setOver(false)}
        onDrop={onDrop}
        className={`flex flex-col items-center gap-2 rounded-card border border-dashed p-8 text-center ${over ? 'border-focus bg-surface-2' : 'border-line-strong'}`}
      >
        <UploadCloud size={32} aria-hidden className="text-fg-muted" />
        <p className="text-card-title">{t('data.upload.drop')}</p>
        <p className="text-caption text-fg-muted">{t('data.upload.or')}</p>
        <Button variant="secondary" onClick={() => input.current?.click()}>
          {t('data.upload.choose')}
        </Button>
        <input
          ref={input}
          type="file"
          accept=".csv,.xlsx,.xls"
          className="sr-only"
          aria-label={t('data.upload.choose')}
          onChange={(e) => onChange(e.target.files?.[0] ?? null)}
        />
        <p className="text-caption text-fg-muted">{t('data.upload.accepted')}</p>
        <p className="text-caption text-fg-muted">{t('data.upload.localOnly')}</p>
      </div>
      <dl className="mt-4 grid gap-2 text-body sm:grid-cols-3" aria-live="polite">
        {file ? (
          <>
            <div>
              <dt className="text-label text-fg-secondary">{t('data.upload.name')}</dt>
              <dd className="break-all">{file.name}</dd>
            </div>
            <div>
              <dt className="text-label text-fg-secondary">{t('data.upload.size')}</dt>
              <dd className="tabular-nums">
                {f.number(Math.max(1, Math.round(file.size / 1024)))} {tc('units.kb')}
              </dd>
            </div>
            <div>
              <dt className="text-label text-fg-secondary">{t('data.upload.type')}</dt>
              <dd>{file.type || file.name.split('.').pop()?.toUpperCase()}</dd>
            </div>
          </>
        ) : (
          <p className="text-fg-muted sm:col-span-3">{t('data.upload.none')}</p>
        )}
      </dl>
    </div>
  )
}
