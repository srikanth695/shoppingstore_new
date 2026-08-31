import mongoose from 'mongoose';
import request from 'supertest';
import express from 'express';
import jwt from 'jsonwebtoken';
import orderRoutes from '../routes/orders.js';
import productRoutes from '../routes/products.js';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import { describe, it, before, after } from 'node:test';
import assert from 'node:assert';
import { MongoMemoryServer } from 'mongodb-memory-server';

const app = express();
app.use(express.json());
app.use('/orders', orderRoutes);
app.use('/products', productRoutes);

process.env.JWT_SECRET = 'test-secret';

let mongoServer;

describe('Order API Transaction Test', () => {
  before(async () => {
    mongoServer = await MongoMemoryServer.create({
      replSet: { enabled: true }
    });
    const uri = mongoServer.getUri();
    await mongoose.connect(uri);
    await User.deleteMany({});
    await Product.deleteMany({});
    await Order.deleteMany({});
  });

  after(async () => {
    await mongoose.disconnect();
    if (mongoServer) {
      await mongoServer.stop();
    }
  });

  it('Successful order creation decrements stock', async () => {
    const user = await User.create({
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123',
      role: 'user'
    });

    const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET);

    const product = await Product.create({
      name: 'Test Product',
      description: 'A test product',
      price: 100,
      stock: 10,
      sold: 0,
      image: 'test-image.jpg'
    });

    const res = await request(app)
      .post('/orders')
      .set('Authorization', `Bearer ${token}`)
      .send({
        items: [{ productId: product._id.toString(), quantity: 2 }]
      });

    assert.strictEqual(res.status, 200, `Expected 200, got ${res.status}. Body: ${JSON.stringify(res.body)}`);
    assert.ok(res.body.orderId, 'Expected orderId in response');

    const updatedProduct = await Product.findById(product._id);
    assert.strictEqual(updatedProduct.stock, 8, `Expected stock 8, got ${updatedProduct.stock}`);
  });

  it('Insufficient stock rolls back stock changes', async () => {
    const user = await User.findOne({ email: 'test@example.com' });
    const product = await Product.findOne({ name: 'Test Product' });
    const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET);

    // Current stock is 8 from previous test
    const res = await request(app)
      .post('/orders')
      .set('Authorization', `Bearer ${token}`)
      .send({
        items: [{ productId: product._id.toString(), quantity: 10 }]
      });

    assert.strictEqual(res.status, 400, `Expected 400, got ${res.status}. Body: ${JSON.stringify(res.body)}`);
    assert.ok(res.body.error.includes('Insufficient stock'), `Expected error containing 'Insufficient stock', got: ${res.body.error}`);

    const updatedProduct = await Product.findById(product._id);
    assert.strictEqual(updatedProduct.stock, 8, `Expected stock 8, got ${updatedProduct.stock}`);
  });

  it('Invalid product ID returns 400', async () => {
    const user = await User.findOne({ email: 'test@example.com' });
    const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET);
    const invalidId = '65af1234567890abcdef1234'; // Invalid format

    const res = await request(app)
      .post('/orders')
      .set('Authorization', `Bearer ${token}`)
      .send({
        items: [{ productId: invalidId, quantity: 1 }]
      });

    assert.strictEqual(res.status, 400, `Expected 400, got ${res.status}`);
  });

  it('RBAC - Admin can create product', async () => {
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'adminpassword123',
      role: 'admin'
    });

    const token = jwt.sign({ userId: admin._id, role: admin.role }, process.env.JWT_SECRET);

    const res = await request(app)
      .post('/products')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'Admin Product',
        description: 'Should succeed',
        price: 20,
        stock: 10,
        image: 'admin.jpg'
      });

    assert.strictEqual(res.status, 201, `Expected 201, got ${res.status}. Body: ${JSON.stringify(res.body)}`);
  });

  it('RBAC - User cannot create product', async () => {
    const user = await User.findOne({ email: 'test@example.com' });
    const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET);

    const res = await request(app)
      .post('/products')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'User Product',
        description: 'Should fail',
        price: 20,
        stock: 10,
        image: 'user.jpg'
      });

    assert.strictEqual(res.status, 403, `Expected 403, got ${res.status}`);
  });
});
