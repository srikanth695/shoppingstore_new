#!/usr/bin/env node

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const requiredFiles = [
  // Frontend files
  'src/App.tsx',
  'src/main.tsx',
  'src/index.css',
  'src/App.css',
  'src/components/Navbar.tsx',
  'src/pages/Login.tsx',
  'src/pages/Signup.tsx',
  'src/pages/Products.tsx',
  'src/pages/Cart.tsx',
  'src/pages/Orders.tsx',
  'src/pages/OrderConfirmation.tsx',
  'src/store/authStore.ts',
  'src/store/cartStore.ts',
  'src/styles/auth.css',
  'src/styles/products.css',
  'src/styles/cart.css',
  'src/styles/orders.css',
  'src/styles/navbar.css',
  'src/styles/confirmation.css',
  
  // Backend files
  'server/index.js',
  'server/config/database.js',
  'server/models/User.js',
  'server/models/Product.js',
  'server/models/Order.js',
  'server/routes/auth.js',
  'server/routes/products.js',
  'server/routes/orders.js',
  'server/middleware/auth.js',
  'server/lib/orderItems.js',
  
  // Config files
  'vite.config.ts',
  'tsconfig.json',
  'tsconfig.node.json',
  'package.json',
  'index.html',
  '.env.example',
  'README.md'
]

console.log('🧪 Testing ShoppingStore Modern Project Structure\n')
console.log('=' .repeat(50))

let passed = 0
let failed = 0

requiredFiles.forEach((file) => {
  const filePath = path.join(__dirname, file)
  const exists = fs.existsSync(filePath)
  
  if (exists) {
    console.log(`✅ ${file}`)
    passed++
  } else {
    console.log(`❌ ${file}`)
    failed++
  }
})

console.log('=' .repeat(50))
console.log(`\n📊 Results: ${passed} passed, ${failed} failed out of ${requiredFiles.length} files\n`)

if (failed === 0) {
  console.log('🎉 All files present! Project structure is valid.')
  console.log('\n📝 Next steps:')
  console.log('1. npm install')
  console.log('2. cp .env.example .env')
  console.log('3. Update .env with your MongoDB URI')
  console.log('4. npm run dev:all\n')
  process.exit(0)
} else {
  console.log(`❌ ${failed} files are missing.`)
  process.exit(1)
}
