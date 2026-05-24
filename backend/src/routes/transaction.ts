import express from 'express';
import { getTransactions, deposit, withdraw, transfer } from '../controllers/transaction';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

router.get('/:accountId/transactions', authMiddleware, getTransactions);
router.post('/:accountId/deposit', authMiddleware, deposit);
router.post('/:accountId/withdraw', authMiddleware, withdraw);
router.post('/:accountId/transfer', authMiddleware, transfer);

export default router;
