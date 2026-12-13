import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useJobs } from '../JobsContext'
import useRequest from '../hooks/useRequest'
import { Back, Missing } from '../components/JobInfo'
import { stages, validate } from '../jobs'

const emptyJob = { company: '', role: '', date: '', stage: 'Sent' }

export default function JobForm() {
  const { id } = useParams()
  const { jobs, setJobs } = useJobs()
  const job = jobs.find((item) => item.id === id)
  const [form, setForm] = useState(job || emptyJob)
  const [errors, setErrors] = useState({})
  const { request, busy, error } = useRequest()
  const navigate = useNavigate()

  if (id && !job) return <Missing />

  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: '' })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const issues = validate(form)
    setErrors(issues)
    const firstError = Object.keys(issues)[0]
    if (firstError) {
      event.currentTarget.elements.namedItem(firstError).focus()
      return
    }

    const saved = await request(id ? 'PUT' : 'POST', id, form)
    if (!saved) return

    if (id) {
      setJobs(jobs.map((item) => (item.id === id ? saved : item)))
    } else {
      setJobs([saved, ...jobs])
    }
    navigate('/jobs/' + saved.id, { replace: true })
  }

  function field(name, label, type = 'text') {
    return (
      <label>
        {label}
        <input
          type={type}
          name={name}
          value={form[name]}
          onChange={handleChange}
          required
          maxLength={100}
          aria-invalid={!!errors[name]}
          aria-describedby={name + '-error'}
        />
        <span role="alert" id={name + '-error'}>
          {errors[name]}
        </span>
      </label>
    )
  }

  return (
    <article>
      <Back />
      <section>
        <h1>{id ? 'Edit application' : 'Add application'}</h1>
        <form onSubmit={handleSubmit} noValidate>
          {field('company', 'Company')}
          {field('role', 'Role')}
          {field('date', 'Application date', 'date')}
          <label>
            Stage
            <select name="stage" value={form.stage} onChange={handleChange} required>
              {stages.map((stage) => (
                <option key={stage}>{stage}</option>
              ))}
            </select>
            {errors.stage && <span role="alert">{errors.stage}</span>}
          </label>
          {error && <p role="alert">{error}</p>}
          <footer>
            <Link to={id ? '/jobs/' + id : '/jobs'}>Cancel</Link>
            <button className="primary" disabled={busy}>
              {busy ? 'Saving…' : 'Save application'}
            </button>
          </footer>
        </form>
      </section>
    </article>
  )
}
