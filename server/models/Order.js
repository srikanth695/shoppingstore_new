import mongoose from 'mongoose'

const orderSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  customerName: { type: String, default: '' },
  customerEmail: { type: String, default: '' },
  items: [{
    productId: String,
    name: String,
    price: Number,
    quantity: Number,
    unit: String
  }],
  total: { type: Number, required: true },
  status: { type: String, default: 'pending', enum: ['pending', 'shipped', 'delivered'] },
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.model('Order', orderSchema)
