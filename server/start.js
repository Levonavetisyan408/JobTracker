import express from 'express'
import { createApi } from './api.js'

const app = express()
app.use('/api/jobs', createApi())
app.use(express.static('dist'))
const port = Number(process.env.PORT || 3000)
app.listen(port, process.env.HOST || '127.0.0.1', () => {
  console.log('JobTrack running on port ' + port)
})
