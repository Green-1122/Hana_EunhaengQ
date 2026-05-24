import { pool } from '../database/connection';
import { generateId, generateAccountNumber } from '../utils/auth';

export interface Account {
  id: string;
  user_id: string;
  account_number: string;
  account_type: 'savings' | 'checking';
  balance: number;
  currency: string;
  status: 'active' | 'inactive' | 'frozen';
  created_at?: Date;
  updated_at?: Date;
}

export const createAccount = async (userId: string, accountType: 'savings' | 'checking' = 'checking') => {
  const connection = await pool.getConnection();
  try {
    const id = generateId();
    const accountNumber = generateAccountNumber();

    await connection.execute(
      `INSERT INTO accounts (id, user_id, account_number, account_type) 
       VALUES (?, ?, ?, ?)`,
      [id, userId, accountNumber, accountType]
    );

    return getAccountById(id);
  } finally {
    connection.release();
  }
};

export const getAccountById = async (id: string) => {
  const connection = await pool.getConnection();
  try {
    const [rows]: any = await connection.execute('SELECT * FROM accounts WHERE id = ?', [id]);
    return rows[0] || null;
  } finally {
    connection.release();
  }
};

export const getAccountsByUserId = async (userId: string) => {
  const connection = await pool.getConnection();
  try {
    const [rows]: any = await connection.execute('SELECT * FROM accounts WHERE user_id = ?', [userId]);
    return rows || [];
  } finally {
    connection.release();
  }
};

export const getAccountByNumber = async (accountNumber: string) => {
  const connection = await pool.getConnection();
  try {
    const [rows]: any = await connection.execute('SELECT * FROM accounts WHERE account_number = ?', [accountNumber]);
    return rows[0] || null;
  } finally {
    connection.release();
  }
};

export const updateAccountBalance = async (accountId: string, amount: number) => {
  const connection = await pool.getConnection();
  try {
    await connection.execute(
      `UPDATE accounts SET balance = balance + ? WHERE id = ?`,
      [amount, accountId]
    );
    return getAccountById(accountId);
  } finally {
    connection.release();
  }
};

export const setAccountBalance = async (accountId: string, balance: number) => {
  const connection = await pool.getConnection();
  try {
    await connection.execute(
      `UPDATE accounts SET balance = ? WHERE id = ?`,
      [balance, accountId]
    );
    return getAccountById(accountId);
  } finally {
    connection.release();
  }
};
