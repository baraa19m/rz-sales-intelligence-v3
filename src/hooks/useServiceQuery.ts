import { useCallback, useEffect, useRef, useState } from 'react'
import type { ServiceResult } from '../services/analyticsService'

export type QueryState<T> =
  { status: 'loading' } | { status: 'empty' } | { status: 'error'; retry: () => void } | { status: 'ready'; data: T }

/** Reads from a service boundary. `key` changes (for example filters) trigger a new read. */
export function useServiceQuery<T>(fetcher: () => Promise<ServiceResult<T>>, key: string): QueryState<T> {
  const [state, setState] = useState<QueryState<T>>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)
  const fetcherRef = useRef(fetcher)
  fetcherRef.current = fetcher
  const retry = useCallback(() => setAttempt((n) => n + 1), [])

  useEffect(() => {
    let cancelled = false
    fetcherRef
      .current()
      .then((result) => {
        if (!cancelled)
          setState(result.status === 'ready' ? { status: 'ready', data: result.data } : { status: 'empty' })
      })
      .catch(() => {
        if (!cancelled) setState({ status: 'error', retry })
      })
    return () => {
      cancelled = true
    }
  }, [key, attempt, retry])

  return state
}
