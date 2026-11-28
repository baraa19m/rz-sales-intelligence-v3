import type { ExecutiveOverviewData, FilterState } from '../types'

export type ServiceResult<T> = { status: 'no-data' } | { status: 'ready'; data: T }

/** Boundary for the future analytics API. Today it makes no request and returns no data. */
export interface AnalyticsService {
  getExecutiveOverview(filters: FilterState): Promise<ServiceResult<ExecutiveOverviewData>>
}

export const analyticsService: AnalyticsService = {
  getExecutiveOverview: () => Promise.resolve({ status: 'no-data' }),
}
