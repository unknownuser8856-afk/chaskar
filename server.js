import express from 'express';
import http from 'http';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import { Server as IOServer } from 'socket.io';
import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';
import uploadRoutes from './routes/upload.js';
import courseRoutes from './routes/course.js';
import enrollRoutes from './routes/enroll.js';
import progressRoutes from './routes/progress.js';
import reviewRoutes from './routes/review.js';
import notifRoutes from './routes/notifications.js';
import adminRoutes from './routes/admin.js';
import searchRoutes from './routes/search.js';
import paymentsRoutes from './routes/payments.js';
import streamRoutes from './routes/stream.js';

dotenv.config();
await connectDB();

const app = express();
const server = http.createServer(app);
const io = new IOServer(server, { cors: { origin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000', methods: ['GET','POST'], credentials: true } });

app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000', credentials: true }));
app.use(express.json({ limit: '50mb' }));
app.use(cookieParser(process.env.COOKIE_SECRET));

// mount routes
app.use('/api/auth', authRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/course', courseRoutes);
app.use('/api/enroll', enrollRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/review', reviewRoutes);
app.use('/api/notifications', notifRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/payments', paymentsRoutes);
app.use('/api/stream', streamRoutes);

// Socket.IO: broadcast example
io.on('connection', (socket) => {
  console.log('socket connected', socket.id);
});

app.get('/', (req,res)=>res.send('SkillShare production backend'));
const PORT = process.env.PORT || 5000;
server.listen(PORT, ()=>console.log('Backend listening on', PORT));

export { io };
