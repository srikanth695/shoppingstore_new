import mongoose from 'mongoose'

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{
    productId: String,
    name: String,
    price: Number,
    quantity: Number
  }],
  total: { type: Number, required: true },
  status: { type: String, default: 'pending', enum: ['pending', 'shipped', 'delivered'] },
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.model('Order', orderSchema)
