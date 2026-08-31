import express from 'express'
import Product from '../models/Product.js'
import { verifyToken, isAdmin } from '../middleware/auth.js'
import { parseProductPayload } from '../lib/productPayload.js'
import { ValidationError, NotFoundError } from '../lib/errors.js'

const router = express.Router()

router.get('/', async (req, res, next) => {
  try {
    const products = await Product.find().sort({ name: 1 })
    res.json(products)
  } catch (error) {
    next(error)
  }
})

router.post('/', verifyToken, isAdmin, async (req, res, next) => {
  try {
    const payload = parseProductPayload(req.body)
    const product = await Product.create(payload)
    res.status(201).json(product)
  } catch (error) {
    next(error)
  }
})

router.get('/:id', async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) {
      throw new NotFoundError('Product not found')
    }
    res.json(product)
  } catch (error) {
    next(error)
  }
})

router.delete('/:id', verifyToken, isAdmin, async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)
    if (!product) {
      throw new NotFoundError('Product not found')
    }
    res.json({ message: 'Product deleted successfully' })
  } catch (error) {
    next(error)
  }
})

export default router
