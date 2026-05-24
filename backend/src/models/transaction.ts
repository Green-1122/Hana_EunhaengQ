import { pool } from '../database/connection';
import { generateId } from '../utils/auth';

export interface Transaction {
  id: string;
  account_id: string;
  type: 'deposit' | 'withdrawal' | 'transfer' | 'payment';
  amount: number;
  recipient_account_id?: string;
  description?: string;
  status: 'pending' | 'completed' | 'failed';
  created_at?: Date;
}

export const createTransaction = async (transaction: Omit<Transaction, 'id' | 'created_at'>) => {
  const connection = await pool.getConnection();
  try {
    const id = generateId();

    await connection.execute(
      `INSERT INTO transactions (id, account_id, type, amount, recipient_account_id, description, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        transaction.account_id,
        transaction.type,
        transaction.amount,
        transaction.recipient_account_id,
        transaction.description,
        transaction.status,
      ]
    );

    return getTransactionById(id);
  } finally {
    connection.release();
  }
};

export const getTransactionById = async (id: string) => {
  const connection = await pool.getConnection();
  try {
    const [rows]: any = await connection.execute('SELECT * FROM transactions WHERE id = ?', [id]);
    return rows[0] || null;
  } finally {
    connection.release();
  }
};

export const getTransactionsByAccountId = async (accountId: string, limit = 50, offset = 0) => {
  const connection = await pool.getConnection();
  try {
    const [rows]: any = await connection.execute(
      'SELECT * FROM transactions WHERE account_id = ? ORDER BY created_at DESC LIMIT ? OFFSET ?',
      [accountId, limit, offset]
    );
    return rows || [];
  } finally {
    connection.release();
  }
};

export const getTransactionCount = async (accountId: string) => {
  const connection = await pool.getConnection();
  try {
    const [rows]: any = await connection.execute(
      'SELECT COUNT(*) as count FROM transactions WHERE account_id = ?',
      [accountId]
    );
    return rows[0]?.count || 0;
  } finally {
    connection.release();
  }
};
