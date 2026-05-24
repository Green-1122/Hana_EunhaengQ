import { Response } from 'express';
import { createBill, getBillsByAccountId, updateBillStatus, deleteBill } from '../models/bill';
import { getAccountById, updateAccountBalance } from '../models/account';
import { createTransaction } from '../models/transaction';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../middleware/auth';

export const getBills = async (req: AuthRequest, res: Response): Promise<void> => {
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

    const bills = await getBillsByAccountId(accountId);

    res.json(successResponse(200, 'Bills retrieved successfully', bills));
  } catch (error) {
    console.error('Get bills error:', error);
    res.status(500).json(errorResponse(500, 'Failed to retrieve bills'));
  }
};

export const createNewBill = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { accountId } = req.params;
    const { payee_name, amount, due_date } = req.body;

    if (!payee_name || !amount || !due_date) {
      res.status(400).json(errorResponse(400, 'Missing required fields'));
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

    const bill = await createBill({
      account_id: accountId,
      payee_name,
      amount,
      due_date: new Date(due_date),
      status: 'pending',
    });

    res.status(201).json(successResponse(201, 'Bill created successfully', bill));
  } catch (error) {
    console.error('Create bill error:', error);
    res.status(500).json(errorResponse(500, 'Failed to create bill'));
  }
};

export const payBill = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { accountId, billId } = req.params;

    const account = await getAccountById(accountId);
    if (!account) {
      res.status(404).json(errorResponse(404, 'Account not found'));
      return;
    }

    if (account.user_id !== req.userId) {
      res.status(403).json(errorResponse(403, 'Unauthorized'));
      return;
    }

    const bills = await getBillsByAccountId(accountId);
    const bill = bills.find((b: any) => b.id === billId);

    if (!bill) {
      res.status(404).json(errorResponse(404, 'Bill not found'));
      return;
    }

    if (account.balance < bill.amount) {
      res.status(400).json(errorResponse(400, 'Insufficient funds'));
      return;
    }

    // Update account balance
    await updateAccountBalance(accountId, -bill.amount);

    // Update bill status
    await updateBillStatus(billId, 'paid');

    // Create transaction
    const transaction = await createTransaction({
      account_id: accountId,
      type: 'payment',
      amount: bill.amount,
      description: `Bill payment to ${bill.payee_name}`,
      status: 'completed',
    });

    res.json(successResponse(200, 'Bill paid successfully', { bill, transaction }));
  } catch (error) {
    console.error('Pay bill error:', error);
    res.status(500).json(errorResponse(500, 'Failed to pay bill'));
  }
};

export const removeBill = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { accountId, billId } = req.params;

    const account = await getAccountById(accountId);
    if (!account) {
      res.status(404).json(errorResponse(404, 'Account not found'));
      return;
    }

    if (account.user_id !== req.userId) {
      res.status(403).json(errorResponse(403, 'Unauthorized'));
      return;
    }

    const bills = await getBillsByAccountId(accountId);
    const bill = bills.find((b: any) => b.id === billId);

    if (!bill) {
      res.status(404).json(errorResponse(404, 'Bill not found'));
      return;
    }

    await deleteBill(billId);

    res.json(successResponse(200, 'Bill deleted successfully'));
  } catch (error) {
    console.error('Delete bill error:', error);
    res.status(500).json(errorResponse(500, 'Failed to delete bill'));
  }
};
