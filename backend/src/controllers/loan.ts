import { Response } from 'express';
import { createSavingsGoal, getSavingsGoalsByAccountId, updateSavingsGoal, deleteSavingsGoal } from '../models/savingsGoal';
import { getAccountById, updateAccountBalance } from '../models/account';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../middleware/auth';

export const getSavingsGoals = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { accountId } = req.params;

    const account = await getAccountById(accountId);
    if (!account) {
      res.status(404).json(errorResponse(404, 'Account not found'));
      return;
    }

    if (account.user_id !== req.userId) {
      res.status(403).json(errorResponse(403, 'Unauthorized'));
      return;
    }

    const goals = await getSavingsGoalsByAccountId(accountId);

    res.json(successResponse(200, 'Savings goals retrieved successfully', goals));
  } catch (error) {
    console.error('Get savings goals error:', error);
    res.status(500).json(errorResponse(500, 'Failed to retrieve savings goals'));
  }
};

export const createNewGoal = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { accountId } = req.params;
    const { goal_name, target_amount, deadline } = req.body;

    if (!goal_name || !target_amount || target_amount <= 0) {
      res.status(400).json(errorResponse(400, 'Invalid goal details'));
      return;
    }

    const account = await getAccountById(accountId);
    if (!account) {
      res.status(404).json(errorResponse(404, 'Account not found'));
      return;
    }

    if (account.user_id !== req.userId) {
      res.status(403).json(errorResponse(403, 'Unauthorized'));
      return;
    }

    const goal = await createSavingsGoal({
      account_id: accountId,
      goal_name,
      target_amount,
      current_amount: 0,
      deadline: deadline ? new Date(deadline) : undefined,
      status: 'active',
    });

    res.status(201).json(successResponse(201, 'Savings goal created successfully', goal));
  } catch (error) {
    console.error('Create goal error:', error);
    res.status(500).json(errorResponse(500, 'Failed to create savings goal'));
  }
};

export const contributeToGoal = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { accountId, goalId } = req.params;
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      res.status(400).json(errorResponse(400, 'Invalid amount'));
      return;
    }

    const account = await getAccountById(accountId);
    if (!account) {
      res.status(404).json(errorResponse(404, 'Account not found'));
      return;
    }

    if (account.user_id !== req.userId) {
      res.status(403).json(errorResponse(403, 'Unauthorized'));
      return;
    }

    if (account.balance < amount) {
      res.status(400).json(errorResponse(400, 'Insufficient funds'));
      return;
    }

    const goals = await getSavingsGoalsByAccountId(accountId);
    const goal = goals.find((g: any) => g.id === goalId);

    if (!goal) {
      res.status(404).json(errorResponse(404, 'Savings goal not found'));
      return;
    }

    // Deduct from account
    await updateAccountBalance(accountId, -amount);

    // Update goal
    const newAmount = Math.min(goal.current_amount + amount, goal.target_amount);
    const newStatus = newAmount >= goal.target_amount ? 'completed' : 'active';

    const updatedGoal = await updateSavingsGoal(goalId, {
      current_amount: newAmount,
      status: newStatus,
    });

    res.json(successResponse(200, 'Contribution successful', updatedGoal));
  } catch (error) {
    console.error('Contribute to goal error:', error);
    res.status(500).json(errorResponse(500, 'Failed to contribute to savings goal'));
  }
};

export const removeGoal = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { accountId, goalId } = req.params;

    const account = await getAccountById(accountId);
    if (!account) {
      res.status(404).json(errorResponse(404, 'Account not found'));
      return;
    }

    if (account.user_id !== req.userId) {
      res.status(403).json(errorResponse(403, 'Unauthorized'));
      return;
    }

    const goals = await getSavingsGoalsByAccountId(accountId);
    const goal = goals.find((g: any) => g.id === goalId);

    if (!goal) {
      res.status(404).json(errorResponse(404, 'Savings goal not found'));
      return;
    }

    await deleteSavingsGoal(goalId);

    res.json(successResponse(200, 'Savings goal deleted successfully'));
  } catch (error) {
    console.error('Delete goal error:', error);
    res.status(500).json(errorResponse(500, 'Failed to delete savings goal'));
  }
};
