import express from 'express'
import User from '../models/User.js'
import { generateToken } from '../middleware/auth.js'

const router = express.Router()

router.post('/signup', async (req, res) => {
  try {
    const { email, password, name } = req.body
    
    const existing = await User.findOne({ email })
    if (existing) {
      return res.status(400).json({ error: 'Email already registered' })
    }

    const user = new User({ email, password, name })
    await user.save()

    const token = generateToken(user._id.toString())
    res.json({ token, user: { name: user.name, email: user.email } })
  } catch (error) {
    res.status(500).json({ error: 'Signup failed' })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    
    const user = await User.findOne({ email })
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const token = generateToken(user._id.toString())
    res.json({ token, user: { name: user.name, email: user.email } })
  } catch (error) {
    res.status(500).json({ error: 'Login failed' })
  }
})

export default router
