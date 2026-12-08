import express from 'express';
import { getRates, updateRates } from '../controllers/rateController.js';
import { protect, requireAdmin } from '../middleware/auth.js';

const router = express.Router();
router.get('/', getRates);
router.put('/', protect, requireAdmin, updateRates);

export default router;
