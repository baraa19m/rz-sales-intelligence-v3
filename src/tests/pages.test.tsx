import { render, screen, within } from '@testing-library/react'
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

beforeEach(() => localStorage.setItem('rz.role', 'admin'))

const PAGES: [string, string][] = [
  ['/executive', 'Executive Overview'],
  ['/sales', 'Sales Performance'],
  ['/customers', 'Customers'],
  ['/customers/preview', 'Customer 360'],
  ['/customers/C-1', 'Customer 360'],
  ['/opportunities', 'Opportunities'],
  ['/products', 'Products'],
  ['/models', 'Models'],
  ['/admin', 'Administration'],
]

describe('every page renders for the administrator', () => {
  it.each(PAGES)('%s shows one h1: %s', async (path, title) => {
    renderAt(path)
    const headings = await screen.findAllByRole('heading', { level: 1 })
    expect(headings).toHaveLength(1)
    expect(headings[0]).toHaveTextContent(title)
  })
})

describe('tabs', () => {
  it.each([
    ['/customers', ['Directory', 'Segmentation', 'Risk and Retention']],
    ['/opportunities', ['Weekly Actions', 'Cross-Selling', 'Customer Growth']],
    ['/customers/preview', ['Overview', 'Purchases', 'Risk and Growth', 'Recommendations', 'Feedback']],
    ['/admin', ['Users', 'Mappings', 'MSL', 'Settings', 'Schedule', 'Audit log', 'Data Management']],
  ])('%s exposes ARIA tabs and every tab opens', async (path, names) => {
    renderAt(path)
    for (const name of names) {
      await userEvent.click(await screen.findByRole('tab', { name }))
      expect(screen.getByRole('tab', { name })).toHaveAttribute('aria-selected', 'true')
      expect(screen.getByRole('tabpanel')).toBeInTheDocument()
    }
  })

  it('moves between tabs with the arrow keys', async () => {
    renderAt('/customers')
    const first = await screen.findByRole('tab', { name: 'Directory' })
    first.focus()
    await userEvent.keyboard('{ArrowRight}')
    expect(screen.getByRole('tab', { name: 'Segmentation' })).toHaveAttribute('aria-selected', 'true')
  })

  it('shows all eight RFM segments in the legend', async () => {
    renderAt('/customers?tab=segmentation')
    const legend = (await screen.findByRole('heading', { name: 'Segments' })).closest('section')!
    for (const s of ['Champions', 'Loyal', 'Potential', 'New', 'Needs Attention', 'At Risk', 'Hibernating', 'Lost'])
      expect(within(legend).getByText(s)).toBeInTheDocument()
  })
})

describe('no fabricated data', () => {
  it('Customer 360 preview invents no customer', async () => {
    renderAt('/customers/preview')
    expect((await screen.findAllByText('No customer selected')).length).toBeGreaterThan(0)
  })
  it('Models shows M1 to M9 with placeholders only', async () => {
    renderAt('/models')
    for (let i = 1; i <= 9; i++)
      expect(await screen.findByRole('button', { name: new RegExp(`^M${i}\\b`) })).toBeInTheDocument()
  })
})

describe('overlays and interactions', () => {
  it('opens the product drawer and keeps Save disabled', async () => {
    renderAt('/products')
    await userEvent.click(await screen.findByRole('button', { name: 'Preview details panel' }))
    const dialog = await screen.findByRole('dialog', { name: 'Product details' })
    expect(within(dialog).getByRole('button', { name: 'Save' })).toBeDisabled()
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('opens the add-user modal with Save disabled', async () => {
    renderAt('/admin')
    await userEvent.click(await screen.findByRole('button', { name: 'Add user' }))
    const dialog = await screen.findByRole('dialog', { name: 'Add user' })
    expect(within(dialog).getByRole('button', { name: 'Save' })).toBeDisabled()
  })

  it('shows only real local file metadata in Data Management', async () => {
    renderAt('/admin?tab=data')
    const input = await screen.findByLabelText('Choose file', { selector: 'input' })
    await userEvent.upload(input, new File(['a,b\n1,2'], 'sales.csv', { type: 'text/csv' }))
    expect(await screen.findByText('sales.csv')).toBeInTheDocument()
    expect(screen.getByText('text/csv')).toBeInTheDocument()
  })

  it('never fakes progress on the confirm step', async () => {
    renderAt('/admin?tab=data')
    await userEvent.click(await screen.findByRole('button', { name: /Confirm/ }))
    expect(screen.getByRole('progressbar')).not.toHaveAttribute('aria-valuenow')
    expect(screen.getByRole('button', { name: 'Confirm and process' })).toBeDisabled()
  })
})

describe('roles', () => {
  it('hides export for the sales representative and locks Admin out', async () => {
    localStorage.setItem('rz.role', 'rep')
    renderAt('/opportunities')
    await screen.findByRole('heading', { level: 1, name: 'Opportunities' })
    expect(screen.queryByRole('button', { name: 'Export' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Administration' })).not.toBeInTheDocument()
  })
})

describe('filters', () => {
  it('shows no date range on snapshot views and no bar on tabs that need none', async () => {
    renderAt('/customers')
    await screen.findByRole('heading', { level: 1, name: 'Customers' })
    expect(screen.queryByLabelText('Date range')).not.toBeInTheDocument()
    expect(screen.getAllByLabelText('Region').length).toBeGreaterThan(0)
  })
  it('hides the filter bar on Customer 360 overview but shows it on Purchases', async () => {
    renderAt('/customers/preview')
    await screen.findByRole('heading', { level: 1, name: 'Customer 360' })
    expect(screen.queryByText('Filters become available when data is connected.')).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('tab', { name: 'Purchases' }))
    expect(await screen.findAllByLabelText('Date range')).not.toHaveLength(0)
  })
  it('does not offer a role selector any more', async () => {
    renderAt('/executive')
    await screen.findByRole('heading', { level: 1, name: 'Executive Overview' })
    expect(screen.queryByLabelText(/Development preview/)).not.toBeInTheDocument()
  })
})

describe('Arabic', () => {
  it('renders every page in Arabic without raw translation keys', async () => {
    localStorage.setItem('rz.language', 'ar')
    for (const [path] of PAGES) {
      const { container, unmount } = renderAt(path)
      await screen.findAllByRole('heading', { level: 1 })
      expect(container.textContent).not.toMatch(
        /\b(common|nav|sales|customers|customer360|opportunities|products|models|admin|executive)\.[a-zA-Z]/,
      )
      unmount()
    }
  })
})
