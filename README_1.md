Backend production scaffolding

Features added:
- Helmet, CSRF (csurf) middleware, express-validator for inputs
- Socket.IO for real-time notifications
- BullMQ worker for ffprobe processing (thumbnail + duration)
- Stripe checkout session + webhook stub
- Dockerfile ready for production

Run (dev):
  docker-compose up -d redis mongo
  cd backend
  npm install
  npm run dev

Worker:
  cd backend/worker
  npm install
  node worker.js

Notes: Fill backend/.env from .env.example
