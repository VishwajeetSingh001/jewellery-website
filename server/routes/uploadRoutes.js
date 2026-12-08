import express from 'express';
import { upload } from '../middleware/upload.js';
import { protect, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, requireAdmin, upload.array('images', 6), (req, res) => {
  const files = req.files || [];
  const urls = files.map((f) => {
    if (f.buffer) {
      return `data:${f.mimetype};base64,${f.buffer.toString('base64')}`;
    }
    return `/uploads/${f.filename}`;
  });
  res.status(201).json({ urls });
});

export default router;
