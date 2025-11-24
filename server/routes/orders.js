import express from 'express'
import Order from '../models/Order.js'
import { verifyToken } from '../middleware/auth.js'

const router = express.Router()

router.post('/', verifyToken, async (req, res) => {
  try {
    const { items } = req.body
    
    const total = items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0)
    
    const order = new Order({
      userId: req.user.userId,
      items,
      total,
      status: 'pending'
    })
    
    await order.save()
    res.json({ orderId: order._id })
  } catch (error) {
    res.status(500).json({ error: 'Failed to create order' })
  }
})

router.get('/', verifyToken, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.userId }).sort({ createdAt: -1 })
    res.json(orders)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' })
  }
})

export default router
