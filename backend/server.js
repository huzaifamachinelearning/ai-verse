import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'

import dotenv from 'dotenv'
import authRoutes from './routes/auth.js'
import userRoutes from './routes/user.js'
import toolRoutes from './routes/tools.js'

dotenv.config()
const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/auth', authRoutes)
app.use('/api/user', userRoutes)
app.use('/api/tools', toolRoutes)


app.get('/', (req, res) => {
  res.send('ToolHub Backend Running!')
})

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Connected Successfully!'))
  .catch(err => {
    console.log('MongoDB Connection Failed:', err.message)
    process.exit(1)
  })

const PORT = process.env.PORT 
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})