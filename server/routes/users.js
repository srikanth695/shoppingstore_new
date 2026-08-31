import express from 'express'
import User from '../models/User.js'
import { verifyToken, isAdmin } from '../middleware/auth.js'
import { ValidationError, NotFoundError } from '../lib/errors.js'

const router = express.Router()

router.get('/', verifyToken, isAdmin, async (req, res, next) => {
  try {
    const users = await User.find().select('-password')
    res.json(users)
  } catch (error) {
    next(error)
  }
})

router.patch('/:id/role', verifyToken, isAdmin, async (req, res, next) => {
  try {
    const { role } = req.body
    if (!['user', 'admin'].includes(role)) {
      throw new ValidationError('Invalid role. Must be user or admin.')
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: true }
    ).select('-password')

    if (!user) {
      throw new NotFoundError('User not found')
    }

    res.json(user)
  } catch (error) {
    next(error)
  }
})

export default router
