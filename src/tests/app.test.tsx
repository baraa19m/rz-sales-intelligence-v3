import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { AppProviders } from '../app/AppProviders'
import '../i18n'
import { AppRouter } from '../routes/AppRouter'

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppProviders>
        <AppRouter />
      </AppProviders>
    </MemoryRouter>,
  )
}

describe('app shell', () => {
  beforeEach(() => localStorage.setItem('rz.role', 'admin'))

  it('shows the executive page with dashes and no invented data', async () => {
    renderAt('/executive')
    expect(await screen.findByRole('heading', { level: 1, name: 'Executive Overview' })).toBeInTheDocument()
    expect(screen.getAllByText('Awaiting data integration').length).toBeGreaterThan(0)
    expect((await screen.findAllByText('—')).length).toBeGreaterThan(0)
  })

  it('switches to Arabic RTL and remembers it', async () => {
    renderAt('/executive')
    await userEvent.click(await screen.findByRole('button', { name: 'Switch language to Arabic' }))
    expect(document.documentElement.dir).toBe('rtl')
    expect(document.documentElement.lang).toBe('ar')
    expect(localStorage.getItem('rz.language')).toBe('ar')
    await userEvent.click(screen.getByRole('button', { name: 'التبديل إلى اللغة الإنجليزية' }))
    expect(document.documentElement.dir).toBe('ltr')
  })

  it('toggles the dark theme', async () => {
    renderAt('/executive')
    await userEvent.click(await screen.findByRole('button', { name: 'Switch to dark theme' }))
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('shows 403 when the role has no access', async () => {
    localStorage.setItem('rz.role', 'rep')
    renderAt('/sales')
    expect(await screen.findByText('Access denied')).toBeInTheDocument()
  })

  it('shows 404 for unknown routes', async () => {
    renderAt('/nope')
    expect(await screen.findByText('Page not found')).toBeInTheDocument()
  })
})
