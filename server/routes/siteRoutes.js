import express from 'express';
import {
  getPublicSiteData,
  getAdminSiteData,
  updateSections,
  updateSettings,
} from '../controllers/siteController.js';
import { protect, requireAdmin } from '../middleware/auth.js';

const router = express.Router();
router.get('/', getPublicSiteData);
router.get('/admin', protect, requireAdmin, getAdminSiteData);
router.put('/sections', protect, requireAdmin, updateSections);
router.put('/settings', protect, requireAdmin, updateSettings);

export default router;
