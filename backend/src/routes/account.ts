import express from 'express';
import { getAccounts, getAccountDetails, createNewAccount } from '../controllers/account';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

router.get('/', authMiddleware, getAccounts);
router.post('/', authMiddleware, createNewAccount);
router.get('/:accountId', authMiddleware, getAccountDetails);

export default router;
