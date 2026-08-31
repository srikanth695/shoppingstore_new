import express from 'express'
import Advertisement from '../models/Advertisement.js'
import { verifyToken, isAdmin } from '../middleware/auth.js'

const router = express.Router()

router.get('/', async (req, res, next) => {
  try {
    const userRole = req.user?.role || 'all'
    const ads = await Advertisement.find({
      isActive: true,
      $or: [
        { targetRole: 'all' },
        { targetRole: userRole }
      ]
    }).sort({ createdAt: -1 })
    res.json(ads)
  } catch (error) {
    next(error)
  }
})

router.post('/', verifyToken, isAdmin, async (req, res, next) => {
  try {
    const ad = new Advertisement(req.body)
    await ad.save()
    res.status(201).json(ad)
  } catch (error) {
    next(error)
  }
})

router.put('/:id', verifyToken, isAdmin, async (req, res, next) => {
  try {
    const ad = await Advertisement.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!ad) {
      return res.status(404).json({ error: 'Ad not found' })
    }
    res.json(ad)
  } catch (error) {
    next(error)
  }
})

router.delete('/:id', verifyToken, isAdmin, async (req, res, next) => {
  try {
    const ad = await Advertisement.findByIdAndDelete(req.params.id)
    if (!ad) {
      return res.status(404).json({ error: 'Ad not found' })
    }
    res.json({ message: 'Ad deleted' })
  } catch (error) {
    next(error)
  }
})

export default router
