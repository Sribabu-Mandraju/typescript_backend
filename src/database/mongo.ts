import mongoose from 'mongoose';
import { env } from '../config/env';

const connectDB = async () => {
  try {
    await mongoose.connect(env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000, // 5 seconds timeout
    });
    console.log('✅ MongoDB connected successfully');
  } catch (err:any) {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

// Event listeners for better debugging
mongoose.connection.on('connecting', () => {
  console.log('🔄 Connecting to MongoDB...');
});

mongoose.connection.on('disconnected', () => {
  console.log('⚠️  MongoDB disconnected');
});

export default connectDB;