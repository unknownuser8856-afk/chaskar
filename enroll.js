import express from 'express';
import Enrollment from '../models/Enrollment.js';
import Course from '../models/Course.js';
import { requireAuth } from '../middleware/authMiddleware.js';
const router = express.Router();

router.post('/:courseId', requireAuth, async (req,res)=>{
  const course = await Course.findById(req.params.courseId);
  if(!course) return res.status(404).json({ error:'Course not found' });
  const exists = await Enrollment.findOne({ course:course._id, student: req.user._id });
  if(exists) return res.json({ ok:true, enrollment: exists });
  const enroll = await Enrollment.create({ course: course._id, student: req.user._id });
  res.json({ ok:true, enrollment: enroll });
});

router.get('/my', requireAuth, async (req,res)=>{
  const list = await Enrollment.find({ student: req.user._id }).populate('course');
  res.json(list);
});

export default router;