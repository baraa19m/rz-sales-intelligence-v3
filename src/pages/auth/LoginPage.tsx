import { Eye, EyeOff } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/common/Button'
import { TextField } from '../../components/common/Fields'
import { IconButton } from '../../components/common/IconButton'
import { Logo } from '../../components/common/Logo'
import { useToast } from '../../components/feedback/Toast'
import { LanguageSwitcher, ThemeSwitcher } from '../../components/layout/Switchers'
import { HOME_PAGE } from '../../config/permissions'
import { pagePath } from '../../config/navigation'
import { useRole } from '../../contexts/RoleContext'
import { authService } from '../../services/authService'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** The account decides the role: after sign-in the user lands on the home page of that role. */
export function LoginPage() {
  const { t } = useTranslation('auth')
  const { t: tc } = useTranslation()
  const navigate = useNavigate()
  const toast = useToast()
  const { signIn } = useRole()
  const [view, setView] = useState<'signIn' | 'forgot'>('signIn')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  const validateEmail = () =>
    !email ? t('errors.emailRequired') : !EMAIL_PATTERN.test(email) ? t('errors.emailInvalid') : undefined

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const next = {
      email: validateEmail(),
      password: !password && view === 'signIn' ? t('errors.passwordRequired') : undefined,
    }
    setErrors(next)
    if (next.email || next.password || view === 'forgot') return
    setBusy(true)
    const result = await authService.signIn(email, password)
    setBusy(false)
    if (result.status !== 'ok') {
      setErrors({ email: t('errors.unknownAccount') })
      return
    }
    signIn(result.role, remember)
    toast.show('info', t('notConnected'))
    navigate(pagePath(HOME_PAGE[result.role]), { replace: true })
  }

  return (
    <div className="grid min-h-screen bg-bg lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-brand-navy p-12 text-white lg:flex">
        <span className="inline-flex w-fit rounded-card bg-white p-2">
          <Logo height={48} />
        </span>
        <div>
          <p className="text-page-title">{tc('appName')}</p>
          <p className="mt-2 max-w-md text-body text-sidebar-text">{t('tagline')}</p>
        </div>
      </div>

      <div className="relative flex items-center justify-center p-4">
        <div className="absolute end-4 top-4 flex gap-1">
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
        <form onSubmit={submit} noValidate className="w-full max-w-md rounded-card border border-line bg-surface p-6">
          <div className="mb-4 lg:hidden">
            <Logo height={48} />
          </div>
          <h1 className="text-section text-fg">{view === 'signIn' ? t('title') : t('forgotTitle')}</h1>
          <p className="mb-6 mt-1 text-body text-fg-secondary">{view === 'signIn' ? t('subtitle') : t('forgotHelp')}</p>

          <div className="flex flex-col gap-4">
            <TextField
              id="email"
              label={t('email')}
              type="email"
              autoComplete="email"
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />
            {view === 'signIn' && (
              <div className="relative">
                <TextField
                  id="password"
                  label={t('password')}
                  type={show ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  error={errors.password}
                />
                <IconButton
                  label={show ? t('hidePassword') : t('showPassword')}
                  onClick={() => setShow((s) => !s)}
                  className="absolute end-1 top-6"
                >
                  {show ? <EyeOff size={20} /> : <Eye size={20} />}
                </IconButton>
              </div>
            )}
            {view === 'signIn' && (
              <label className="flex items-center gap-2 text-body text-fg">
                <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                {t('remember')}
              </label>
            )}
            {view === 'signIn' ? (
              <Button type="submit" loading={busy}>
                {t('signIn')}
              </Button>
            ) : (
              <span title={tc('disabled.needsData')}>
                <Button type="submit" disabled className="w-full">
                  {t('sendLink')}
                </Button>
              </span>
            )}
            <button
              type="button"
              onClick={() => {
                setErrors({})
                setView(view === 'signIn' ? 'forgot' : 'signIn')
              }}
              className="text-start text-body text-link hover:underline focus-visible:ring-2 focus-visible:ring-focus"
            >
              {view === 'signIn' ? t('forgot') : t('backToSignIn')}
            </button>
            {view === 'signIn' && (
              <p className="rounded-control bg-surface-2 p-3 text-caption text-fg-secondary">{t('roleHint')}</p>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
