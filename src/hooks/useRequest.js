import { useCallback, useState } from 'react'

export default function useRequest() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const request = useCallback(async (method, id, data) => {
    const url = id ? '/api/jobs/' + id : '/api/jobs'
    setBusy(true)
    setError('')

    try {
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await response.json()
      if (!response.ok) {
        setError(result.error || 'Could not save this application.')
        return null
      }
      return result
    } catch {
      setError('Cannot reach the jobs API. Please try again.')
      return null
    } finally {
      setBusy(false)
    }
  }, [])

  return { request, busy, error }
}
