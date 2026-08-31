import mongoose from 'mongoose'

const advertisementSchema = new mongoose.Schema({
  text: { type: String, required: true },
  imageUrl: { type: String, required: true },
  isActive: { type: Boolean, default: true },
  targetRole: { type: String, enum: ['all', 'user', 'admin'], default: 'all' },
  createdAt: { type: Date, default: Date.now }
})

export default mongoose.model('Advertisement', advertisementSchema)
