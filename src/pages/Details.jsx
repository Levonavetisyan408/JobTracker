import { useRef } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Trash2, Pencil } from 'lucide-react'
import { useJobs } from '../JobsContext'
import useRequest from '../hooks/useRequest'
import { Back, Missing, Mark, Badge, formatDate } from '../components/JobInfo'

export default function Details() {
  const { id } = useParams()
  const { jobs, setJobs } = useJobs()
  const job = jobs.find((item) => item.id === id)
  const dialog = useRef(null)
  const navigate = useNavigate()
  const { request, busy, error } = useRequest()
  if (!job) return <Missing />

  async function remove() {
    if (await request('DELETE', id)) {
      setJobs(jobs.filter((item) => item.id !== id))
      navigate('/jobs', { replace: true })
    }
  }
  return (
    <article>
      <Back />
      <section>
        <Mark company={job.company} />
        <h1>{job.company}</h1>
        <h2>{job.role}</h2>
        <p>Applied on {formatDate(job.date)}</p>
        <Badge stage={job.stage} />
        <footer>
          <button className="danger" onClick={() => dialog.current.showModal()}>
            <Trash2 />
            Delete
          </button>
          <Link className="primary" to="edit">
            <Pencil />
            Edit application
          </Link>
        </footer>
      </section>
      <dialog ref={dialog}>
        <h2>Delete application?</h2>
        <p>This will permanently remove your application to {job.company}.</p>
        {error && <p role="alert">{error}</p>}
        <footer>
          <button disabled={busy} onClick={() => dialog.current.close()}>
            Cancel
          </button>
          <button className="danger" disabled={busy} onClick={remove}>
            Confirm deletion
          </button>
        </footer>
      </dialog>
    </article>
  )
}
