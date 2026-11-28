import { makeFormatters } from '../utils/format'

describe('formatters', () => {
  it('uses Western digits in English', () => {
    expect(makeFormatters('en').number(1234)).toBe('1,234')
  })
  it('uses Eastern Arabic digits in Arabic', () => {
    expect(makeFormatters('ar').number(123)).toBe('١٢٣')
  })
  it('formats dates as DD/MM/YYYY in English', () => {
    expect(makeFormatters('en').date(new Date(2026, 10, 28))).toBe('28/11/2026')
  })
})
