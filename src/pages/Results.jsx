import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { useJobs } from '../JobsContext'
import { stages } from '../jobs'
import Metrics from '../components/Metrics'
import { Badge } from '../components/JobInfo'

export default function Results() {
  const { stats } = useJobs()
  return (
    <>
      <h1>Results</h1>
      <Metrics />
      <section>
        <h2>Applications by stage</h2>
        <p>
          {stats.total
            ? stats.replies + ' of ' + stats.total + ' applications received a reply.'
            : 'No applications yet.'}{' '}
          Interviews, offers and rejections count as replies.
        </p>
        {stages.map((stage) => (
          <Link className="bar" key={stage} to={'/jobs?stage=' + stage}>
            <Badge stage={stage} />
            <progress value={stats.counts[stage]} max={stats.total || 1} />
            <b>{stats.counts[stage]}</b>
            <ChevronRight />
          </Link>
        ))}
      </section>
    </>
  )
}
