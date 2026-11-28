import { can, canAccess, HOME_PAGE } from '../config/permissions'

describe('permissions', () => {
  it('lets admin open every page', () => {
    expect(canAccess('admin', 'admin')).toBe(true)
    expect(canAccess('admin', 'models')).toBe(true)
  })
  it('keeps reps out of sales and administration', () => {
    expect(canAccess('rep', 'sales')).toBe(false)
    expect(canAccess('rep', 'admin')).toBe(false)
    expect(canAccess('rep', 'opportunities')).toBe(true)
  })
  it('only allows admin to upload data', () => {
    expect(can('admin', 'uploadData')).toBe(true)
    expect(can('manager', 'uploadData')).toBe(false)
  })
  it('sends each role to its home page', () => {
    expect(HOME_PAGE.rep).toBe('opportunities')
    expect(HOME_PAGE.analyst).toBe('products')
  })
})
