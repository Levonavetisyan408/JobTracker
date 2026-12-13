import express from 'express'
import { randomUUID } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync, existsSync, renameSync } from 'node:fs'
import { join } from 'node:path'
import { validate } from '../src/jobs.js'
const examples = JSON.parse(readFileSync('server/examples.json', 'utf8'))

export function createApi(directory = process.env.DATA_DIR || 'data', seed = examples) {
  const api = express.Router()
  api.use(express.json())
  mkdirSync(directory, { recursive: true })
  const file = join(directory, 'jobs.json')

  function save(jobs) {
    writeFileSync(file + '.tmp', JSON.stringify(jobs, null, 2))
    renameSync(file + '.tmp', file)
  }

  if (!existsSync(file)) save(seed)

  api.use((req, res, next) => {
    req.jobs = JSON.parse(readFileSync(file, 'utf8'))
    next()
  })

  api.param('id', (req, res, next, id) => {
    req.job = req.jobs.find((job) => job.id === id)
    if (!req.job) return res.status(404).json({ error: 'Application not found.' })
    next()
  })

  function checkInput(req, res, next) {
    const errors = validate(req.body || {})
    if (Object.keys(errors).length) return res.status(422).json({ errors })
    const { company, role, date, stage } = req.body
    req.fields = { company: company.trim(), role: role.trim(), date, stage }
    next()
  }

  api.get('/', (req, res) => res.json(req.jobs))
  api.get('/:id', (req, res) => res.json(req.job))

  api.post('/', checkInput, (req, res) => {
    const job = { id: randomUUID(), ...req.fields }
    save([job, ...req.jobs])
    res.status(201).json(job)
  })

  api.put('/:id', checkInput, (req, res) => {
    Object.assign(req.job, req.fields)
    save(req.jobs)
    res.json(req.job)
  })

  api.delete('/:id', (req, res) => {
    save(req.jobs.filter((job) => job.id !== req.params.id))
    res.json({ id: req.params.id })
  })

  return api
}
