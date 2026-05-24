import express from 'express';
import { getSavingsGoals, createNewGoal, contributeToGoal, removeGoal } from '../controllers/loan';
import { authMiddleware } from '../middleware/auth';

const router = express.Router();

router.get('/:accountId/goals', authMiddleware, getSavingsGoals);
router.post('/:accountId/goals', authMiddleware, createNewGoal);
router.post('/:accountId/goals/:goalId/contribute', authMiddleware, contributeToGoal);
router.delete('/:accountId/goals/:goalId', authMiddleware, removeGoal);

export default router;
