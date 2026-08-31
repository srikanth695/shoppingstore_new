import express from 'express'
import User from '../models/User.js'
import { generateToken, verifyToken } from '../middleware/auth.js'
import { ValidationError, NotFoundError, UnauthorizedError } from '../lib/errors.js'

const router = express.Router()
const MIN_PASSWORD_LENGTH = 8

function normalizeEmail(email) {
  return typeof email === 'string' ? email.trim().toLowerCase() : ''
}

router.post('/signup', async (req, res, next) => {
  try {
    const name = typeof req.body.name === 'string' ? req.body.name.trim() : ''
    const email = normalizeEmail(req.body.email)
    const password = req.body.password

    if (!name) {
      throw new ValidationError('Name is required')
    }
    if (!email) {
      throw new ValidationError('Email is required')
    }
    if (typeof password !== 'string' || password.length < MIN_PASSWORD_LENGTH) {
      throw new ValidationError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters`)
    }

    const existing = await User.findOne({ email })
    if (existing) {
      throw new ValidationError('Email already registered')
    }

    const user = new User({ email, password, name })
    await user.save()

    const token = generateToken(user)
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    })
    res.json({ user: { name: user.name, email: user.email, role: user.role } })
  } catch (error) {
    next(error)
  }
})

router.post('/login', async (req, res, next) => {
  try {
    const email = normalizeEmail(req.body.email)
    const { password } = req.body

    const user = await User.findOne({ email })
    if (!user || !(await user.comparePassword(password))) {
      throw new UnauthorizedError('Invalid credentials')
    }

    const token = generateToken(user)
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    })
    res.json({ user: { name: user.name, email: user.email, role: user.role } })
  } catch (error) {
    next(error)
  }
})

router.post('/logout', (req, res) => {
  res.clearCookie('token')
  res.json({ message: 'Logged out successfully' })
})

router.get('/me', verifyToken, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.userId).select('-password')
    if (!user) {
      throw new NotFoundError('User not found')
    }
    res.json({ user })
  } catch (error) {
    next(error)
  }
})

export default router
