import express from 'express';
import { createRoom, getRoomById } from '../controllers/roomController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/create', protect, createRoom);
router.get('/:id', protect, getRoomById);

export default router;
