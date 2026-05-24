import express from 'express';
import { getBills, createNewBill, payBill, removeBill } from '../controllers/bill';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

router.get('/:accountId/bills', authMiddleware, getBills);
router.post('/:accountId/bills', authMiddleware, createNewBill);
router.post('/:accountId/bills/:billId/pay', authMiddleware, payBill);
router.delete('/:accountId/bills/:billId', authMiddleware, removeBill);

export default router;
