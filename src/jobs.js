export const stages = ['Sent', 'Interview', 'Offer', 'Rejected']

export function validate(job) {
  const errors = {}
  for (const field of ['company', 'role']) {
    const text = job[field]
    if (typeof text !== 'string' || !text.trim() || text.length > 100) {
      errors[field] = 'Enter 1–100 characters.'
    }
  }

  // Check the calendar too, because JavaScript can roll February 30 into March.
  const date = new Date(job.date)
  if (
    !/^[1-9]\d{3}-\d\d-\d\d$/.test(job.date) ||
    isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== job.date
  ) {
    errors.date = 'Choose a valid application date.'
  }
  if (!stages.includes(job.stage)) errors.stage = 'Choose a stage.'
  return errors
}

export function summary(jobs) {
  const counts = { Sent: 0, Interview: 0, Offer: 0, Rejected: 0 }
  for (const job of jobs) counts[job.stage]++

  const total = jobs.length
  const replies = total - counts.Sent
  const rate = total === 0 ? 0 : Math.round((100 * replies) / total)
  return { counts, total, replies, rate }
}
