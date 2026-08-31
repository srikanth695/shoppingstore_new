import mongoose from 'mongoose';
import request from 'supertest';
import express from 'express';
import jwt from 'jsonwebtoken';
import orderRoutes from '../routes/orders.js';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import assert from 'node:assert';

const app = express();
app.use(express.json());
app.use('/orders', orderRoutes);

process.env.JWT_SECRET = 'test-secret';
process.env.MONGODB_URI = 'mongodb://localhost:27017/shoppingstore_test';

async function runTests() {
  console.log('Starting tests...');
  await mongoose.connect(process.env.MONGODB_URI);
  await User.deleteMany({});
  await Product.deleteMany({});
  await Order.deleteMany({});

  try {
    console.log('\n--- Test Case 1: Successful order ---');
    const user = await User.create({
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123'
    });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET);

    const product = await Product.create({
      name: 'Test Product',
      description: 'A test product',
      price: 100,
      stock: 10,
      sold: 0
    });

    const res1 = await request(app)
      .post('/orders')
      .set('Authorization', `Bearer ${token}`)
      .send({
        items: [{ productId: product._id.toString(), quantity: 2 }]
      });

    console.log('Response 1 status:', res1.status);
    console.log('Response 1 body:', res1.body);

    assert.strictEqual(res1.status, 200, 'Expected status 200');
    assert.ok(res1.body.orderId, 'Expected orderId');

    const updatedProduct1 = await Product.findById(product._id);
    console.log('Product stock after Test 1:', updatedProduct1.stock);
    assert.strictEqual(updatedProduct1.stock, 8, 'Stock should be 8');

    console.log('\n--- Test Case 2: Insufficient stock ---');
    const res2 = await request(app)
      .post('/orders')
      .set('Authorization', `Bearer ${token}`)
      .send({
        items: [{ productId: product._id.toString(), quantity: 10 }]
      });

    console.log('Response 2 status:', res2.status);
    console.log('Response 2 body:', res2.body);

    assert.strictEqual(res2.status, 400, 'Expected status 400');
    assert.ok(res2.body.error.includes('Insufficient stock'), 'Error should mention insufficient stock');

    const updatedProduct2 = await Product.findById(product._id);
    console.log('Product stock after Test 2:', updatedProduct2.stock);
    assert.strictEqual(updatedProduct2.stock, 8, 'Stock should still be 8');

    console.log('\nTests passed successfully!');
  } catch (err) {
    console.error('\nTests failed!');
    console.error(err);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

runTests();
