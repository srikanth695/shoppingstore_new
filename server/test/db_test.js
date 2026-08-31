import mongoose from 'mongoose';

async function testConnection() {
  try {
    const uri = 'mongodb://localhost:27017/shoppingstore_test';
    console.log(`Attempting to connect to ${uri}...`);
    await mongoose.connect(uri);
    console.log('Connected successfully!');
    await mongoose.disconnect();
  } catch (err) {
    console.error('Connection failed:', err);
    process.exit(1);
  }
}

testConnection();
