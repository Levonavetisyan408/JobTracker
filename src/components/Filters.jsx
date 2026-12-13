import { Search, ArrowDownUp } from 'lucide-react'
import { stages } from '../jobs'
import { useJobs } from '../JobsContext'

export default function Filters({ search, stage, sort, change }) {
  const { stats } = useJobs()
  return (
    <>
      <div className="tools">
        <label>
          <Search />
          <input
            type="search"
            aria-label="Search company or role"
            placeholder="Search company or role"
            value={search}
            onChange={(e) => change('q', e.target.value)}
          />
        </label>
        <label>
          <ArrowDownUp />
          <select
            aria-label="Sort by date"
            value={sort}
            onChange={(e) => change('sort', e.target.value)}
          >
            <option value="new">Newest first</option>
            <option value="old">Oldest first</option>
          </select>
        </label>
      </div>
      <div className="tabs">
        {['All', ...stages].map((name) => (
          <button key={name} aria-pressed={stage === name} onClick={() => change('stage', name)}>
            {name} <small>{name === 'All' ? stats.total : stats.counts[name]}</small>
          </button>
        ))}
      </div>
    </>
  )
}
