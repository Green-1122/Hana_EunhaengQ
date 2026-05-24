import { Response } from 'express';
import { getAccountsByUserId, getAccountById, createAccount } from '../models/account';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../middleware/auth';

export const getAccounts = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const accounts = await getAccountsByUserId(req.userId!);

    res.json(successResponse(200, 'Accounts retrieved successfully', accounts));
  } catch (error) {
    console.error('Get accounts error:', error);
    res.status(500).json(errorResponse(500, 'Failed to retrieve accounts'));
  }
};

export const getAccountDetails = async (req: AuthRequest, res: Response): Promise<void> => {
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

    res.json(successResponse(200, 'Account details retrieved', account));
  } catch (error) {
    console.error('Get account details error:', error);
    res.status(500).json(errorResponse(500, 'Failed to retrieve account details'));
  }
};

export const createNewAccount = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { account_type } = req.body;

    if (!account_type || !['savings', 'checking'].includes(account_type)) {
      res.status(400).json(errorResponse(400, 'Invalid account type'));
      return;
    }

    const account = await createAccount(req.userId!, account_type);

    res.status(201).json(successResponse(201, 'Account created successfully', account));
  } catch (error) {
    console.error('Create account error:', error);
    res.status(500).json(errorResponse(500, 'Failed to create account'));
  }
};
