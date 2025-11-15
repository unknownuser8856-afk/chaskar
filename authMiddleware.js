import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
import User from '../models/User.js';

export const requireAuth = async (req,res,next)=>{
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({ error:'Missing token' });
  const token = auth.split(' ')[1];
  try{
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');
    const user = await User.findById(payload.id);
    if(!user) return res.status(401).json({ error:'User not found' });
    if(user.banned) return res.status(403).json({ error:'User banned' });
    req.user = user;
    next();
  }catch(e){ return res.status(401).json({ error:'Invalid token' }); }
};

export const requireRole = (role)=> (req,res,next)=>{
  if(!req.user) return res.status(401).json({ error:'Unauthorized' });
  if(req.user.role !== role) return res.status(403).json({ error:'Forbidden' });
  next();
};