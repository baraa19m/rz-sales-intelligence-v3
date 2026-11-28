import type { TFunction } from 'i18next'
import type { ReactNode } from 'react'
import type { ColumnSpec } from './DataTable'

export type Row = Record<string, unknown>

/** Builds translated column specs from ids: header = t(`${prefix}.${id}`). */
export function makeColumns(
  t: TFunction,
  prefix: string,
  ids: readonly string[],
  options: { numeric?: readonly string[]; render?: Record<string, (row: Row) => ReactNode> } = {},
): ColumnSpec<Row>[] {
  return ids.map((id) => ({
    id,
    header: t(`${prefix}.${id}`),
    numeric: options.numeric?.includes(id),
    render: options.render?.[id],
  }))
}
