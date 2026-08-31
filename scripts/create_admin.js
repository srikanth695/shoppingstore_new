import mongoose from 'mongoose'
import User from '../server/models/User.js'
import dotenv from 'dotenv'

dotenv.config()

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/shoppingstore')
    console.log('Connected to MongoDB')

    const adminEmail = 'admin@example.com'
    const adminUser = await User.findOne({ email: adminEmail })

    if (adminUser) {
      console.log('Admin user already exists.')
    } else {
      const admin = new User({
        name: 'Admin User',
        email: adminEmail,
        password: 'adminpassword123',
        role: 'admin'
      })
      await admin.save()
      console.log('Admin user created successfully.')
    }

    await mongoose.disconnect()
  } catch (error) {
    console.error('Error creating admin:', error)
    process.exit(1)
  }
}

createAdmin()
