import './loadEnv.js'
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import authRoutes from './routes/auth.js'
import productRoutes from './routes/products.js'
import orderRoutes from './routes/orders.js'
import userRoutes from './routes/users.js'
import adsRoutes from './routes/ads.js'
import { connectDB } from './config/database.js'
import errorHandler from './middleware/errorMiddleware.js'

if (!process.env.JWT_SECRET) {
  console.error('JWT_SECRET is required')
  process.exit(1)
}

const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use(cookieParser())

// Connect to MongoDB
connectDB()

// Routes
app.use('/auth', authRoutes)
app.use('/products', productRoutes)
app.use('/orders', orderRoutes)
app.use('/users', userRoutes)
app.use('/ads', adsRoutes)
app.use('/users', userRoutes)

// Error handling
app.use(errorHandler)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
