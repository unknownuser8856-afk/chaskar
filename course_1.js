import express from 'express';
import Course from '../models/Course.js';
import { requireAuth } from '../middleware/authMiddleware.js';
const router = express.Router();

// create course
router.post('/', requireAuth, async (req,res)=>{
  const { title, description, price, category, tags } = req.body;
  if(req.user.role !== 'teacher' && req.user.role !== 'admin') return res.status(403).json({ error:'Only teachers can create' });
  const course = await Course.create({ title, description, price:price||0, category, tags, teacher: req.user._id });
  res.json(course);
});

// add lesson
router.post('/:id/lessons', requireAuth, async (req,res)=>{
  const course = await Course.findById(req.params.id);
  if(!course) return res.status(404).json({ error:'Course not found' });
  if(course.teacher.toString() !== req.user._id.toString() && req.user.role!=='admin') return res.status(403).json({ error:'Not allowed' });
  const lesson = req.body;
  course.lessons.push(lesson);
  await course.save();
  res.json(course);
});

// publish/unpublish
router.post('/:id/publish', requireAuth, async (req,res)=>{
  const course = await Course.findById(req.params.id);
  if(!course) return res.status(404).json({ error:'Course not found' });
  if(course.teacher.toString() !== req.user._id.toString() && req.user.role!=='admin') return res.status(403).json({ error:'Not allowed' });
  course.published = !!req.body.published;
  await course.save();
  res.json(course);
});

// list courses / search
router.get('/', async (req,res)=>{
  const q = req.query.q || '';
  const courses = await Course.find({ title: new RegExp(q,'i'), published:true }).populate('teacher','name email');
  res.json(courses);
});

router.get('/:id', async (req,res)=>{
  const course = await Course.findById(req.params.id).populate('teacher','name email');
  if(!course) return res.status(404).json({ error:'Not found' });
  res.json(course);
});

export default router;