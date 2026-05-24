import { pool } from '../database/connection';
import { generateId } from '../utils/auth';

export interface Loan {
  id: string;
  account_id: string;
  principal_amount: number;
  interest_rate: number;
  loan_term_months: number;
  monthly_payment: number;
  remaining_balance: number;
  status: 'active' | 'completed' | 'defaulted';
  start_date: Date;
  created_at?: Date;
  updated_at?: Date;
}

export const createLoan = async (loan: Omit<Loan, 'id' | 'created_at' | 'updated_at'>) => {
  const connection = await pool.getConnection();
  try {
    const id = generateId();

    await connection.execute(
      `INSERT INTO loans (id, account_id, principal_amount, interest_rate, loan_term_months, monthly_payment, remaining_balance, status, start_date) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        id,
        loan.account_id,
        loan.principal_amount,
        loan.interest_rate,
        loan.loan_term_months,
        loan.monthly_payment,
        loan.remaining_balance,
        loan.status,
        loan.start_date,
      ]
    );

    return getLoanById(id);
  } finally {
    connection.release();
  }
};

export const getLoanById = async (id: string) => {
  const connection = await pool.getConnection();
  try {
    const [rows]: any = await connection.execute('SELECT * FROM loans WHERE id = ?', [id]);
    return rows[0] || null;
  } finally {
    connection.release();
  }
};

export const getLoansByAccountId = async (accountId: string) => {
  const connection = await pool.getConnection();
  try {
    const [rows]: any = await connection.execute('SELECT * FROM loans WHERE account_id = ?', [accountId]);
    return rows || [];
  } finally {
    connection.release();
  }
};

export const updateLoanBalance = async (id: string, newBalance: number) => {
  const connection = await pool.getConnection();
  try {
    await connection.execute('UPDATE loans SET remaining_balance = ? WHERE id = ?', [newBalance, id]);
    return getLoanById(id);
  } finally {
    connection.release();
  }
};

export const updateLoanStatus = async (id: string, status: 'active' | 'completed' | 'defaulted') => {
  const connection = await pool.getConnection();
  try {
    await connection.execute('UPDATE loans SET status = ? WHERE id = ?', [status, id]);
    return getLoanById(id);
  } finally {
    connection.release();
  }
};
