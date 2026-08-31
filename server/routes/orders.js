import express from 'express'
import mongoose from 'mongoose'
import Order from '../models/Order.js'
import Product from '../models/Product.js'
import User from '../models/User.js'
import { verifyToken } from '../middleware/auth.js'
import { validateAndMergeItems, buildPricedOrder } from '../lib/orderItems.js'
import { ValidationError, NotFoundError } from '../lib/errors.js'

const router = express.Router()

router.post('/', verifyToken, async (req, res, next) => {
  const session = await mongoose.startSession()
  try {
    session.startTransaction()

    const mergedItems = validateAndMergeItems(req.body.items)
    const invalidId = mergedItems.find((item) => !mongoose.isValidObjectId(item.productId))
    if (invalidId) {
      await session.abortTransaction()
      throw new ValidationError('One or more products not found')
    }

    const products = await Product.find({
      _id: { $in: mergedItems.map((item) => item.productId) }
    }).session(session)

    const { orderItems, total } = buildPricedOrder(mergedItems, products)

    for (const line of orderItems) {
      const updated = await Product.findOneAndUpdate(
        { _id: line.productId, stock: { $gte: line.quantity } },
        { $inc: { stock: -line.quantity, sold: line.quantity } },
        { new: true, session }
      )
      if (!updated) {
        await session.abortTransaction()
        throw new ValidationError(`Insufficient stock for ${line.name}`)
      }
    }

    const user = await User.findById(req.user.userId).session(session)
    if (!user) {
      throw new NotFoundError('User not found')
    }

    const order = new Order({
      userId: req.user.userId,
      customerName: user.name || '',
      customerEmail: user.email || '',
      items: orderItems,
      total,
      status: 'pending'
    })

    await order.save({ session })

    await session.commitTransaction()
    res.json({ orderId: order._id })
  } catch (error) {
    if (session.inTransaction()) {
      await session.abortTransaction()
    }
    next(error)
  } finally {
    session.endSession()
  }
})

router.get('/', verifyToken, async (req, res, next) => {
  try {
    const orders = await Order.find({ userId: req.user.userId }).sort({ createdAt: -1 })
    res.json(orders)
  } catch (error) {
    next(error)
  }
})

router.get('/:id', verifyToken, async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      throw new ValidationError('Invalid order ID format')
    }
    const order = await Order.findOne({ _id: req.params.id, userId: req.user.userId })
    if (!order) {
      throw new NotFoundError('Order not found')
    }
    res.json(order)
  } catch (error) {
    next(error)
  }
})

export default router
