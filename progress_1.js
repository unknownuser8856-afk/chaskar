import express from 'express';
import Progress from '../models/Progress.js';
import { requireAuth } from '../middleware/authMiddleware.js';
const router = express.Router();

router.post('/mark', requireAuth, async (req,res)=>{
  const { course, lesson, completed } = req.body;
  if(!course || !lesson) return res.status(400).json({ error:'Missing' });
  const obj = await Progress.findOneAndUpdate({ course, student:req.user._id, lesson }, { completed: !!completed, updatedAt: new Date() }, { upsert:true, new:true });
  res.json(obj);
});

router.get('/course/:courseId', requireAuth, async (req,res)=>{
  const items = await Progress.find({ course: req.params.courseId, student: req.user._id });
  res.json(items);
});

export default router;