import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import morgan from 'morgan'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

import contactRouter from './Routes/Contacts.js'

dotenv.config({ path: './config.env' })

const app = express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const rawOrigin = process.env.CLIENT_ORIGIN || '*'
const allowedOrigin = rawOrigin !== '*' ? rawOrigin.replace(/\/$/, '') : '*'

app.use(
  cors({
    origin: allowedOrigin === '*' ? '*' : [allowedOrigin, `${allowedOrigin}/`],
  }),
)
app.use(express.json())
app.use(morgan('dev'))

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'API running', time: new Date().toISOString() })
})

app.use('/api/contact', contactRouter)

const RESUME_FILES = {
  cce: 'Prakhar_Agrawal_Resume_CCE.pdf',
  cse: 'Prakhar_Agrawal_Resume_CSE.pdf',
  pdf: 'Prakhar_Agrawal_Resume.pdf',
  docx: 'Prakhar_Agrawal_Resume.docx',
}

app.get('/api/download/resume/:variant', (req, res) => {
  const variant = req.params.variant.toLowerCase()
  const filename = RESUME_FILES[variant]

  if (!filename) {
    return res.status(404).json({ message: 'Resume variant not found' })
  }

  const filePath = path.join(__dirname, 'files', filename)
  res.download(filePath, filename, (err) => {
    if (err && !res.headersSent) {
      const status = err.code === 'ENOENT' ? 404 : 500
      res.status(status).json({
        message: status === 404 ? `Resume file not found: ${filename}` : `Failed to download ${variant.toUpperCase()}`,
      })
    }
  })
})

const MONGO_URI = process.env.MONGO_URI

const PORT = process.env.PORT || 5000

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected')
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`)
    })
  })
  .catch((err) => {
    console.error('MongoDB connection error', err)
    process.exit(1)
  })

export default app