import express from 'express';
import Notification from '../models/Notification.js';
import { requireAuth } from '../middleware/authMiddleware.js';
const router = express.Router();

router.get('/my', requireAuth, async (req,res)=>{
  const list = await Notification.find({ user: req.user._id }).sort({ createdAt:-1 });
  res.json(list);
});

router.post('/create', requireAuth, async (req,res)=>{
  // only allow teachers/admins to create notifications for users
  const { userId, title, body } = req.body;
  if(req.user.role !== 'teacher' && req.user.role !== 'admin') return res.status(403).json({ error:'Not allowed' });
  const n = await Notification.create({ user: userId, title, body });
  res.json(n);
});

export default router;