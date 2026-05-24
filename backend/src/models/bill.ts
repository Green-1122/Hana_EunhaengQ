import { pool } from '../database/connection';
import { generateId } from '../utils/auth';

export interface Bill {
  id: string;
  account_id: string;
  payee_name: string;
  amount: number;
  due_date: Date;
  status: 'pending' | 'paid' | 'overdue';
  created_at?: Date;
  updated_at?: Date;
}

export const createBill = async (bill: Omit<Bill, 'id' | 'created_at' | 'updated_at'>) => {
  const connection = await pool.getConnection();
  try {
    const id = generateId();

    await connection.execute(
      `INSERT INTO bills (id, account_id, payee_name, amount, due_date, status) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [id, bill.account_id, bill.payee_name, bill.amount, bill.due_date, bill.status]
    );

    return getBillById(id);
  } finally {
    connection.release();
  }
};

export const getBillById = async (id: string) => {
  const connection = await pool.getConnection();
  try {
    const [rows]: any = await connection.execute('SELECT * FROM bills WHERE id = ?', [id]);
    return rows[0] || null;
  } finally {
    connection.release();
  }
};

export const getBillsByAccountId = async (accountId: string) => {
  const connection = await pool.getConnection();
  try {
    const [rows]: any = await connection.execute('SELECT * FROM bills WHERE account_id = ? ORDER BY due_date ASC', [accountId]);
    return rows || [];
  } finally {
    connection.release();
  }
};

export const updateBillStatus = async (id: string, status: 'pending' | 'paid' | 'overdue') => {
  const connection = await pool.getConnection();
  try {
    await connection.execute('UPDATE bills SET status = ? WHERE id = ?', [status, id]);
    return getBillById(id);
  } finally {
    connection.release();
  }
};

export const deleteBill = async (id: string) => {
  const connection = await pool.getConnection();
  try {
    await connection.execute('DELETE FROM bills WHERE id = ?', [id]);
  } finally {
    connection.release();
  }
};
