import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import authRoutes from './routes/auth.js';
import leadRoutes from './routes/leads.js';
import brokerRoutes from './routes/brokers.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:4173',
  process.env.CLIENT_URL
].filter(Boolean);

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(null, true); // allow local previews smoothly
    },
    credentials: true
  })
);
app.use(express.json({ limit: '10mb' }));
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }));

app.locals.useMongo = false;

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: "Let's Build Together API",
    storage: app.locals.useMongo ? 'mongodb' : 'local-json',
    timestamp: new Date().toISOString()
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/brokers', brokerRoutes);

app.use((err, _req, res, _next) => {
  console.error('API Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

function isConfiguredMongoUri(uri) {
  return (
    typeof uri === 'string' &&
    uri.trim().length > 0 &&
    !uri.includes('user:pass@cluster.mongodb.net') &&
    !uri.includes('<db_password>') &&
    !uri.includes('<password>')
  );
}

async function start() {
  if (isConfiguredMongoUri(process.env.MONGO_URI)) {
    try {
      await mongoose.connect(process.env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
      app.locals.useMongo = true;
      console.log('Connected to MongoDB');
    } catch (err) {
      console.warn('MongoDB unavailable, using local JSON fallback store:', err.message);
      app.locals.useMongo = false;
    }
  } else {
    console.log('MONGO_URI placeholder detected — running with local JSON store in server/data/');
  }

  app.listen(PORT, () => {
    console.log(`Let's Build Together API listening on http://localhost:${PORT}`);
  });
}

start();
