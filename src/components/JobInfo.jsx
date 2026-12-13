import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { stages } from '../jobs'

export function Badge({ stage }) {
  return <span className={'badge tone' + stages.indexOf(stage)}>{stage}</span>
}
export function Mark({ company }) {
  const palette = ['#5145ca', '#166977', '#b44c24', '#252838', '#227950', '#a03675']
  return (
    <b className="mark" style={{ background: palette[company.charCodeAt(0) % palette.length] }}>
      {Array.from(company)[0].toUpperCase()}
    </b>
  )
}
export const formatDate = (date) =>
  new Date(date + 'T12:00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
export function Back() {
  return (
    <Link className="back" to="/jobs">
      <ArrowLeft />
      All applications
    </Link>
  )
}
export function Missing() {
  return (
    <>
      <Back />
      <h1>Page not found</h1>
    </>
  )
}
