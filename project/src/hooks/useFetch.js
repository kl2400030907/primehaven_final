import { useEffect, useState, useCallback } from 'react'
import api from '../services/apiClient'

/**
 * Generic data-fetching hook with loading/error/refetch.
 * @param {string|null} url - null disables the fetch
 * @param {object} options
 */
export function useFetch(url, { deps = [], transform } = {}) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(!!url)
  const [error, setError] = useState(null)

  const refetch = useCallback(async () => {
    if (!url) {
      setData(null)
      setLoading(false)
      return
    }
    setLoading(true)
    setError(null)
    try {
      const res = await api.get(url)
      const value = transform ? transform(res.data) : res.data
      setData(value)
    } catch (err) {
      const msg =
        err?.response?.data?.message || err?.message || 'Something went wrong while loading data.'
      setError(msg)
      setData(null)
    } finally {
      setLoading(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url, ...deps])

  useEffect(() => {
    refetch()
  }, [refetch])

  return { data, loading, error, refetch, setData }
}

/**
 * Normalize a list response that may be an array or { content: [...] } (Spring page).
 */
export function normalizeList(payload) {
  if (!payload) return []
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload.content)) return payload.content
  if (Array.isArray(payload.data)) return payload.data
  return []
}
