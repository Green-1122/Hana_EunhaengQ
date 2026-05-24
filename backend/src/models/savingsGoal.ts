import { pool } from '../database/connection';
import { generateId } from '../utils/auth';

export interface SavingsGoal {
  id: string;
  account_id: string;
  goal_name: string;
  target_amount: number;
  current_amount: number;
  deadline?: Date;
  status: 'active' | 'completed' | 'cancelled';
  created_at?: Date;
  updated_at?: Date;
}

export const createSavingsGoal = async (goal: Omit<SavingsGoal, 'id' | 'created_at' | 'updated_at'>) => {
  const connection = await pool.getConnection();
  try {
    const id = generateId();

    await connection.execute(
      `INSERT INTO savings_goals (id, account_id, goal_name, target_amount, current_amount, deadline, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [id, goal.account_id, goal.goal_name, goal.target_amount, goal.current_amount || 0, goal.deadline, goal.status]
    );

    return getSavingsGoalById(id);
  } finally {
    connection.release();
  }
};

export const getSavingsGoalById = async (id: string) => {
  const connection = await pool.getConnection();
  try {
    const [rows]: any = await connection.execute('SELECT * FROM savings_goals WHERE id = ?', [id]);
    return rows[0] || null;
  } finally {
    connection.release();
  }
};

export const getSavingsGoalsByAccountId = async (accountId: string) => {
  const connection = await pool.getConnection();
  try {
    const [rows]: any = await connection.execute('SELECT * FROM savings_goals WHERE account_id = ?', [accountId]);
    return rows || [];
  } finally {
    connection.release();
  }
};

export const updateSavingsGoal = async (id: string, updates: Partial<SavingsGoal>) => {
  const connection = await pool.getConnection();
  try {
    const fields = Object.keys(updates)
      .filter((key) => key !== 'id')
      .map((key) => `${key} = ?`)
      .join(', ');

    const values = Object.keys(updates)
      .filter((key) => key !== 'id')
      .map((key) => updates[key as keyof SavingsGoal]);

    if (fields.length === 0) return null;

    await connection.execute(`UPDATE savings_goals SET ${fields} WHERE id = ?`, [...values, id]);

    return getSavingsGoalById(id);
  } finally {
    connection.release();
  }
};

export const deleteSavingsGoal = async (id: string) => {
  const connection = await pool.getConnection();
  try {
    await connection.execute('DELETE FROM savings_goals WHERE id = ?', [id]);
  } finally {
    connection.release();
  }
};
