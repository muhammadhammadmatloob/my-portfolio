import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { env } from './config/env.js';
import apiRoutes from './routes/api.js';
import { errorHandler, notFound } from './middleware/errors.js';

const app = express();
const uploadDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../uploads');

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(
  cors({
    origin(origin, callback) {
      const allowed = [env.clientUrl, 'http://localhost:5173', 'http://127.0.0.1:5173'];
      if (!origin || allowed.includes(origin)) return callback(null, true);
      return callback(new Error('Origin not allowed by CORS.'));
    }
  })
);
app.use(express.json({ limit: '1mb' }));
app.use('/uploads', express.static(uploadDir, { maxAge: '7d' }));
app.use('/api', apiRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
