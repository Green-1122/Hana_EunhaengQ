import express from 'express';
import authRoutes from './auth';
import accountRoutes from './account';
import transactionRoutes from './transaction';
import billRoutes from './bill';
import savingsGoalRoutes from './savingsGoal';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/accounts', accountRoutes);
router.use('/transactions', transactionRoutes);
router.use('/bills', billRoutes);
router.use('/savings', savingsGoalRoutes);

export default router;
