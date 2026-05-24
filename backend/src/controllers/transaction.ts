import { Response } from 'express';
import { createTransaction, getTransactionsByAccountId, getTransactionCount } from '../models/transaction';
import { getAccountById, updateAccountBalance } from '../models/account';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../middleware/auth';

export const getTransactions = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { accountId } = req.params;
    const limit = parseInt(req.query.limit as string) || 50;
    const offset = parseInt(req.query.offset as string) || 0;

    const account = await getAccountById(accountId);
    if (!account) {
      res.status(404).json(errorResponse(404, 'Account not found'));
      return;
    }

    if (account.user_id !== req.userId) {
      res.status(403).json(errorResponse(403, 'Unauthorized'));
      return;
    }

    const transactions = await getTransactionsByAccountId(accountId, limit, offset);
    const total = await getTransactionCount(accountId);

    res.json(
      successResponse(200, 'Transactions retrieved successfully', {
        transactions,
        pagination: { limit, offset, total },
      })
    );
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json(errorResponse(500, 'Failed to retrieve transactions'));
  }
};

export const deposit = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { accountId } = req.params;
    const { amount, description } = req.body;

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

    // Update balance
    await updateAccountBalance(accountId, amount);

    // Create transaction
    const transaction = await createTransaction({
      account_id: accountId,
      type: 'deposit',
      amount,
      description: description || 'Deposit',
      status: 'completed',
    });

    res.status(201).json(successResponse(201, 'Deposit successful', transaction));
  } catch (error) {
    console.error('Deposit error:', error);
    res.status(500).json(errorResponse(500, 'Deposit failed'));
  }
};

export const withdraw = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { accountId } = req.params;
    const { amount, description } = req.body;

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

    // Update balance
    await updateAccountBalance(accountId, -amount);

    // Create transaction
    const transaction = await createTransaction({
      account_id: accountId,
      type: 'withdrawal',
      amount,
      description: description || 'Withdrawal',
      status: 'completed',
    });

    res.status(201).json(successResponse(201, 'Withdrawal successful', transaction));
  } catch (error) {
    console.error('Withdrawal error:', error);
    res.status(500).json(errorResponse(500, 'Withdrawal failed'));
  }
};

export const transfer = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { accountId } = req.params;
    const { toAccountId, amount, description } = req.body;

    if (!amount || amount <= 0) {
      res.status(400).json(errorResponse(400, 'Invalid amount'));
      return;
    }

    const fromAccount = await getAccountById(accountId);
    if (!fromAccount) {
      res.status(404).json(errorResponse(404, 'From account not found'));
      return;
    }

    if (fromAccount.user_id !== req.userId) {
      res.status(403).json(errorResponse(403, 'Unauthorized'));
      return;
    }

    const toAccount = await getAccountById(toAccountId);
    if (!toAccount) {
      res.status(404).json(errorResponse(404, 'To account not found'));
      return;
    }

    if (fromAccount.balance < amount) {
      res.status(400).json(errorResponse(400, 'Insufficient funds'));
      return;
    }

    // Debit from account
    await updateAccountBalance(accountId, -amount);

    // Credit to account
    await updateAccountBalance(toAccountId, amount);

    // Create transaction record
    const transaction = await createTransaction({
      account_id: accountId,
      type: 'transfer',
      amount,
      recipient_account_id: toAccountId,
      description: description || 'Transfer',
      status: 'completed',
    });

    res.status(201).json(successResponse(201, 'Transfer successful', transaction));
  } catch (error) {
    console.error('Transfer error:', error);
    res.status(500).json(errorResponse(500, 'Transfer failed'));
  }
};
