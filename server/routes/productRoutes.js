import express from 'express';
import {
  listProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
  applyBulkPricing,
} from '../controllers/productController.js';
import { protect, requireAdmin } from '../middleware/auth.js';

const router = express.Router();
router.get('/', listProducts);
router.get('/:slug', getProductBySlug);
router.post('/', protect, requireAdmin, createProduct);
router.post('/bulk-pricing', protect, requireAdmin, applyBulkPricing);
router.put('/:id', protect, requireAdmin, updateProduct);
router.delete('/:id', protect, requireAdmin, deleteProduct);

export default router;
