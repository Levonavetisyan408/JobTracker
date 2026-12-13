import { BriefcaseBusiness, MailCheck, Percent } from 'lucide-react'
import { useJobs } from '../JobsContext'

export default function Metrics() {
  const { stats } = useJobs()
  return (
    <div className="metrics">
      {[
        ['Applications', stats.total, BriefcaseBusiness],
        ['Replies', stats.replies, MailCheck],
        ['Response rate', stats.rate + '%', Percent],
      ].map(([label, value, Icon], i) => (
        <section key={label}>
          <i className={'tone' + i}>
            <Icon />
          </i>
          <div>
            {label}
            <strong>{value}</strong>
          </div>
        </section>
      ))}
    </div>
  )
}
