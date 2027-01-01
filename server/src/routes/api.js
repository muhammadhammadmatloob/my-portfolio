import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import multer from 'multer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { login, me } from '../controllers/authController.js';
import { createMessage, getPortfolio, trackVisit } from '../controllers/portfolioController.js';
import {
  createResource,
  deleteResource,
  getStats,
  listResource,
  updateResource
} from '../controllers/adminController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { asyncHandler } from '../middleware/errors.js';
import { databaseReady } from '../config/db.js';

const router = Router();
const uploadDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../uploads');
fs.mkdirSync(uploadDir, { recursive: true });

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many messages. Please wait a little and try again.' }
});

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many login attempts. Please wait and try again.' }
});

const upload = multer({
  storage: multer.diskStorage({
    destination: uploadDir,
    filename: (req, file, callback) => {
      const safe = file.originalname.toLowerCase().replace(/[^a-z0-9.]+/g, '-');
      callback(null, `${Date.now()}-${safe}`);
    }
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, callback) => {
    if (!['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(file.mimetype)) {
      return callback(new Error('Only PNG, JPEG, WebP or GIF images are allowed.'));
    }
    return callback(null, true);
  }
});

router.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'Hammad API', database: databaseReady() ? 'connected' : 'disconnected' });
});

router.get('/portfolio', asyncHandler(getPortfolio));
router.post('/contact', contactLimiter, asyncHandler(createMessage));
router.post('/analytics/visit', asyncHandler(trackVisit));

router.post('/auth/login', loginLimiter, asyncHandler(login));
router.get('/auth/me', requireAuth, me);

router.use('/admin', requireAuth, requireRole('admin', 'editor'));
router.get('/admin/stats', asyncHandler(getStats));
router.post('/admin/upload', upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'Choose an image to upload.' });
  return res.status(201).json({ url: `/uploads/${req.file.filename}` });
});
router.get('/admin/:resource', asyncHandler(listResource));
router.post('/admin/:resource', asyncHandler(createResource));
router.put('/admin/:resource/:id', asyncHandler(updateResource));
router.delete('/admin/:resource/:id', asyncHandler(deleteResource));

export default router;
