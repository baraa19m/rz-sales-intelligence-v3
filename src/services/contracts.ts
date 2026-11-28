import type { ModelRun, User } from '../types'
import type { ServiceResult } from './analyticsService'

/** Typed boundaries for the future backend. Each returns "no data" today and makes no request. */
export interface AuthService {
  signIn(email: string, password: string): Promise<ServiceResult<{ role: string }>>
}
export interface ModelService {
  listModels(): Promise<ServiceResult<ModelRun[]>>
}
export interface ExportService {
  exportTable(tableId: string): Promise<ServiceResult<Blob>>
}
export interface FeedbackService {
  send(customerCode: string, option: string): Promise<ServiceResult<null>>
}
export interface AdminService {
  listUsers(): Promise<ServiceResult<User[]>>
}

const noData = <T>(): Promise<ServiceResult<T>> => Promise.resolve({ status: 'no-data' })

export const modelService: ModelService = { listModels: () => noData() }
export const exportService: ExportService = { exportTable: () => noData() }
export const feedbackService: FeedbackService = { send: () => noData() }
export const adminService: AdminService = { listUsers: () => noData() }
