import express from 'express';
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
const router = express.Router();
import dotenv from 'dotenv';
dotenv.config();

router.post('/register', async (req,res)=>{
  const { name, email, password, role } = req.body;
  if(!name||!email||!password) return res.status(400).json({ error:'Missing fields' });
  const exists = await User.findOne({ email });
  if(exists) return res.status(400).json({ error:'Email exists' });
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password:hashed, role: role||'student' });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secretkey', { expiresIn:'30d' });
  res.json({ user: { id:user._id, name:user.name, email:user.email, role:user.role }, token });
});

router.post('/login', async (req,res)=>{
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if(!user) return res.status(400).json({ error:'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.password);
  if(!ok) return res.status(400).json({ error:'Invalid credentials' });
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secretkey', { expiresIn:'30d' });
  res.json({ user: { id:user._id, name:user.name, email:user.email, role:user.role }, token });
});

export default router;