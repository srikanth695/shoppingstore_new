import mongoose from 'mongoose';
import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import assert from 'node:assert';

async function runTests() {
  console.log('Starting transaction logic test...');
  await mongoose.connect('mongodb://localhost:27017/shoppingstore_test');
  await User.deleteMany({});
  await Product.deleteMany({});
  await Order.deleteMany({});

  try {
    console.log('\n--- Test Case 1: Manual Transaction Simulation (Success) ---');
    const user = await User.create({
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123'
    });

    const product = await Product.create({
      name: 'Test Product',
      description: 'A test product',
      price: 100,
      stock: 10,
      sold: 0,
      image: 'test-image.jpg'
    });

    const session = await mongoose.startSession();
    session.startTransaction();
    try {
      // Simulate order creation logic
      const orderItems = [{ productId: product._id, name: product.name, price: 100, quantity: 2 }];
      const total = 200;

      for (const line of orderItems) {
        const updated = await Product.findOneAndUpdate(
          { _id: line.productId, stock: { $gte: line.quantity } },
          { $inc: { stock: -line.quantity, sold: line.quantity } },
          { new: true, session }
        );
        if (!updated) {
          throw new Error(`Insufficient stock for ${line.name}`);
        }
      }

      const order = new Order({
        userId: user._id,
        customerName: user.name,
        customerEmail: user.email,
        items: orderItems,
        total,
        status: 'pending'
      });

      await order.save({ session });
      await session.commitTransaction();
      console.log('Transaction committed.');
    } catch (err) {
      await session.abortTransaction();
      console.log('Transaction aborted:', err.message);
      throw err;
    } finally {
      session.endSession();
    }

    const updatedProduct = await Product.findById(product._id);
    console.log('Product stock after success:', updatedProduct.stock);
    assert.strictEqual(updatedProduct.stock, 8);

    console.log('\n--- Test Case 2: Manual Transaction Simulation (Failure - Insufficient Stock) ---');
    const session2 = await mongoose.startSession();
    session2.startTransaction();
    try {
      const orderItems2 = [{ productId: product._id, name: product.name, price: 100, quantity: 10 }]; // stock is 8
      const total2 = 1000;

      for (const line of orderItems2) {
        const updated = await Product.findOneAndUpdate(
          { _id: line.productId, stock: { $gte: line.quantity } },
          { $inc: { stock: -line.quantity, sold: line.quantity } },
          { new: true, session: session2 }
        );
        if (!updated) {
          throw new Error(`Insufficient stock for ${line.name}`);
        }
      }
      await session2.commitTransaction();
    } catch (err) {
      await session2.abortTransaction();
      console.log('Transaction aborted as expected:', err.message);
    } finally {
      session2.endSession();
    }

    const updatedProduct2 = await Product.findById(product._id);
    console.log('Product stock after failure:', updatedProduct2.stock);
    assert.strictEqual(updatedProduct2.stock, 8);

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
