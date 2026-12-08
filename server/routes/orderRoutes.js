import express from 'express';
import { createOrder, listOrders, updateOrderStatus } from '../controllers/orderController.js';
import { protect, requireAdmin } from '../middleware/auth.js';

const router = express.Router();
router.post('/', createOrder);
router.get('/', protect, requireAdmin, listOrders);
router.put('/:id/status', protect, requireAdmin, updateOrderStatus);

export default router;
