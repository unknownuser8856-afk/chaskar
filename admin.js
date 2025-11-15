import express from 'express';
import User from '../models/User.js';
import { requireAuth, requireRole } from '../middleware/authMiddleware.js';
const router = express.Router();
router.get('/users', requireAuth, requireRole('admin'), async (req,res)=>{ const users = await User.find().select('-password'); res.json(users); });
router.post('/user/:id/ban', requireAuth, requireRole('admin'), async (req,res)=>{ await User.findByIdAndUpdate(req.params.id,{ banned:true }); res.json({ ok:true }); });
export default router;
