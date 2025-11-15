import express from 'express';
import Review from '../models/Review.js';
import Course from '../models/Course.js';
import { requireAuth } from '../middleware/authMiddleware.js';
const router = express.Router();

router.post('/:courseId', requireAuth, async (req,res)=>{
  const { rating, comment } = req.body;
  const course = await Course.findById(req.params.courseId);
  if(!course) return res.status(404).json({ error:'Course not found' });
  const rev = await Review.create({ course: course._id, student:req.user._id, rating, comment });
  res.json(rev);
});

router.get('/:courseId', async (req,res)=>{
  const revs = await Review.find({ course: req.params.courseId }).populate('student','name');
  res.json(revs);
});

export default router;