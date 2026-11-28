export type FilterKey =
  'dateRange' | 'region' | 'sector' | 'channel' | 'rep' | 'brand' | 'category' | 'segment' | 'risk'

export const DATE_PRESETS = ['last7', 'last30', 'thisMonth', 'thisQuarter', 'thisYear', 'custom'] as const
export type DatePreset = (typeof DATE_PRESETS)[number]

/** Only filters that change what a page shows. Snapshot views (today's customer list, this week's actions) have no date range. */
export const PAGE_FILTERS = {
  executive: ['dateRange', 'region', 'sector', 'channel'],
  sales: ['dateRange', 'region', 'sector', 'channel', 'rep', 'brand'],
  products: ['dateRange', 'channel', 'brand'],
  models: ['dateRange'],
} as const satisfies Record<string, readonly FilterKey[]>

/** Filters per tab, for pages with tabs. A tab with an empty list shows no filter bar. */
export const TAB_FILTERS = {
  customers: {
    directory: ['region', 'sector', 'rep', 'segment', 'risk'],
    segmentation: ['region', 'sector', 'rep'],
    risk: ['region', 'sector', 'rep', 'risk'],
  },
  opportunities: {
    weekly: ['region', 'sector', 'rep', 'segment', 'risk'],
    cross: ['region', 'sector', 'rep', 'category'],
    growth: ['dateRange', 'region', 'sector', 'rep', 'category'],
  },
  customer360: {
    overview: [],
    purchases: ['dateRange', 'category'],
    risk: [],
    recommendations: ['category'],
    feedback: [],
  },
} as const satisfies Record<string, Record<string, readonly FilterKey[]>>
