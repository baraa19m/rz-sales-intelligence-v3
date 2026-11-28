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

async function signInWith(email: string) {
  await userEvent.type(await screen.findByLabelText('Email'), email)
  await userEvent.type(screen.getByLabelText('Password'), 'any-password')
  await userEvent.click(screen.getByRole('button', { name: 'Sign in' }))
}

describe('sign-in decides the role', () => {
  it('sends a visitor without an account to the login page', async () => {
    renderAt('/executive')
    expect(await screen.findByRole('heading', { level: 1, name: 'Sign in' })).toBeInTheDocument()
  })

  it.each([
    ['admin@rz.jo', 'Executive Overview'],
    ['manager@rz.jo', 'Sales Performance'],
    ['rep@rz.jo', 'Opportunities'],
    ['analyst@rz.jo', 'Products'],
  ])('%s lands on %s', async (email, home) => {
    renderAt('/login')
    await signInWith(email)
    expect(await screen.findByRole('heading', { level: 1, name: home })).toBeInTheDocument()
  })

  it('rejects an unknown account', async () => {
    renderAt('/login')
    await signInWith('someone@example.com')
    expect(await screen.findByText('No account matches this email.')).toBeInTheDocument()
  })

  it('shows only what the role may open, and nothing else is selectable', async () => {
    renderAt('/login')
    await signInWith('rep@rz.jo')
    await screen.findByRole('heading', { level: 1, name: 'Opportunities' })
    expect(screen.queryByRole('link', { name: 'Administration' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Sales Performance' })).not.toBeInTheDocument()
  })

  it('signs out back to the login page and forgets the role', async () => {
    renderAt('/login')
    await signInWith('admin@rz.jo')
    await screen.findByRole('heading', { level: 1, name: 'Executive Overview' })
    await userEvent.click(screen.getByRole('button', { name: 'User menu' }))
    await userEvent.click(screen.getByRole('menuitem', { name: 'Sign out' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Sign out' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Sign in' })).toBeInTheDocument()
    expect(sessionStorage.getItem('rz.role')).toBeNull()
  })
})
