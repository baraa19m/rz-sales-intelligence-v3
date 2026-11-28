import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { FilterState } from '../types'

const NON_FILTER_PARAMS = ['tab', 'breakdown', 'model']

/** Filters live in the URL query string so a view can be shared and restored. */
export function useFilters() {
  const [params, setParams] = useSearchParams()
  const filters = useMemo<FilterState>(() => {
    const result: FilterState = {}
    params.forEach((value, key) => {
      if (!NON_FILTER_PARAMS.includes(key)) result[key] = value
    })
    return result
  }, [params])

  const setFilter = useCallback(
    (key: string, value: string) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          if (value) next.set(key, value)
          else next.delete(key)
          if (key === 'range' && value !== 'custom') {
            next.delete('from')
            next.delete('to')
          }
          return next
        },
        { replace: true },
      )
    },
    [setParams],
  )

  const clearAll = useCallback(() => {
    setParams(
      (prev) => {
        const next = new URLSearchParams()
        const tab = prev.get('tab')
        if (tab) next.set('tab', tab)
        return next
      },
      { replace: true },
    )
  }, [setParams])

  const activeKeys = Object.keys(filters).filter((k) => k !== 'from' && k !== 'to')
  return { filters, setFilter, clearAll, activeKeys, activeCount: activeKeys.length }
}
