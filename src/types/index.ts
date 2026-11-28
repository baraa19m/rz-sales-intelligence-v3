/** Data contracts for the future backend. No values are created in the frontend. */
export type RfmSegment =
  'champions' | 'loyal' | 'potential' | 'new' | 'needsAttention' | 'atRisk' | 'hibernating' | 'lost'
export type RiskBand = 'high' | 'medium' | 'low'
export type ActionType = 'winBack' | 'retain' | 'crossSell' | 'grow'

export interface Customer {
  code: string
  sector: string
  region: string
  rep: string
  segment: RfmSegment
  status: string
  risk: RiskBand
  lastPurchase: string
  totalSales: number
}
export interface Product {
  rzNumber: string
  name: string
  category: string
  brand: string
  abc: 'A' | 'B' | 'C'
  xyz: 'X' | 'Y' | 'Z'
  sales: number
  returnRate: number
}
export interface Sale {
  date: string
  customerCode: string
  rzNumber: string
  quantity: number
  amount: number
  channel: string
  region: string
}
export interface Opportunity {
  rank: number
  customerCode: string
  type: ActionType
  priority: RiskBand
  expectedValue: number
  reason: string
}
export interface ModelRun {
  modelId: string
  name: string
  version: string
  status: string
  lastRun: string
}
export interface User {
  name: string
  email: string
  role: string
  status: string
  lastSignIn: string
}

export type KpiKey =
  | 'totalSales'
  | 'activeCustomers'
  | 'atRiskCustomers'
  | 'growthOpportunities'
  | 'totalInvoices'
  | 'averageBasket'
  | 'returnRate'
export type FilterState = Record<string, string>
export interface ExecutiveOverviewData {
  kpis: Partial<Record<KpiKey, number>>
}
