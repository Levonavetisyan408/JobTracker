import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import useRequest from './hooks/useRequest'
import { summary } from './jobs'

const JobsContext = createContext(null)

export function useJobs() {
  return useContext(JobsContext)
}

export function JobsProvider({ children }) {
  const [jobs, setJobs] = useState([])
  const [attempt, setAttempt] = useState(0)
  const { request, error } = useRequest()
  const [loaded, setLoaded] = useState(false)
  const stats = useMemo(() => summary(jobs), [jobs])

  useEffect(() => {
    let active = true
    request('GET').then((data) => {
      if (active && data) {
        setJobs(data)
        setLoaded(true)
      }
    })
    return () => {
      active = false
    }
  }, [request, attempt])

  if (error)
    return (
      <section role="alert">
        {error} <button onClick={() => setAttempt(attempt + 1)}>Retry</button>
      </section>
    )
  if (!loaded) return <p role="status">Loading applications…</p>

  return <JobsContext.Provider value={{ jobs, setJobs, stats }}>{children}</JobsContext.Provider>
}
