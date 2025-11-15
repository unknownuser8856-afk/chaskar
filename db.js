import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo:27017/skillshare';
export default async function connectDB(){ 
  try{
    await mongoose.connect(MONGO_URI, { useNewUrlParser:true, useUnifiedTopology:true });
    console.log('MongoDB connected');
  }catch(e){ console.error('MongoDB connection error', e); process.exit(1); }
}