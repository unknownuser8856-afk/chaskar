import express from 'express';
import Course from '../models/Course.js';
const router = express.Router();
router.get('/', async (req,res)=>{
  const q = req.query.q || '';
  const courses = await Course.find({ title: new RegExp(q,'i'), published:true }).limit(20);
  res.json(courses);
});
export default router;