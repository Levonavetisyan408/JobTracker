import { Link, useSearchParams } from 'react-router-dom'
import { Plus, ChevronRight } from 'lucide-react'
import { useJobs } from '../JobsContext'
import { Mark, Badge, formatDate } from '../components/JobInfo'
import Metrics from '../components/Metrics'
import Filters from '../components/Filters'

export default function Applications() {
  const { jobs } = useJobs()
  const [params, setParams] = useSearchParams()
  const stage = params.get('stage') || 'All'
  const search = params.get('q') || ''
  const sort = params.get('sort') || 'new'

  function change(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const query = search.toLowerCase().trim()
  const visible = jobs.filter((job) => {
    const matchesStage = stage === 'All' || job.stage === stage
    const text = (job.company + ' ' + job.role).toLowerCase()
    return matchesStage && text.includes(query)
  })

  visible.sort((a, b) => a.date.localeCompare(b.date))
  if (sort === 'new') visible.reverse()

  return (
    <>
      <div className="title">
        <h1>Applications</h1>
        <Link className="primary" to="/jobs/new">
          <Plus />
          Add application
        </Link>
      </div>
      <Metrics />
      <section className="panel">
        <Filters search={search} stage={stage} sort={sort} change={change} />
        {visible.length ? (
          <>
            <div className="row labels">
              <span>Company</span>
              <span>Role</span>
              <span>Applied</span>
              <span>Stage</span>
            </div>
            {visible.map((job) => (
              <Link key={job.id} className="row" to={'/jobs/' + job.id}>
                <span>
                  <Mark company={job.company} />
                  {job.company}
                </span>
                <span>{job.role}</span>
                <time>{formatDate(job.date)}</time>
                <Badge stage={job.stage} />
                <ChevronRight />
              </Link>
            ))}
          </>
        ) : (
          <div className="empty">
            {jobs.length ? (
              <>
                <p>No matching applications.</p>
                <button onClick={() => setParams({})}>Clear filters</button>
              </>
            ) : (
              'No applications yet. Add your first application above.'
            )}
          </div>
        )}
      </section>
    </>
  )
}
