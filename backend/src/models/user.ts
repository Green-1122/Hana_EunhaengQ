import { pool } from '../database/connection';
import { generateId, hashPassword } from '../utils/auth';

export interface User {
  id: string;
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  phone?: string;
  date_of_birth?: Date;
  created_at?: Date;
  updated_at?: Date;
}

export const createUser = async (user: Omit<User, 'id' | 'created_at' | 'updated_at'>) => {
  const connection = await pool.getConnection();
  try {
    const id = generateId();
    const hashedPassword = await hashPassword(user.password);

    await connection.execute(
      `INSERT INTO users (id, email, password, first_name, last_name, phone, date_of_birth) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [id, user.email, hashedPassword, user.first_name, user.last_name, user.phone, user.date_of_birth]
    );

    return { id, ...user, password: '' };
  } finally {
    connection.release();
  }
};

export const getUserById = async (id: string) => {
  const connection = await pool.getConnection();
  try {
    const [rows]: any = await connection.execute('SELECT * FROM users WHERE id = ?', [id]);
    return rows[0] || null;
  } finally {
    connection.release();
  }
};

export const getUserByEmail = async (email: string) => {
  const connection = await pool.getConnection();
  try {
    const [rows]: any = await connection.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0] || null;
  } finally {
    connection.release();
  }
};

export const updateUser = async (id: string, updates: Partial<User>) => {
  const connection = await pool.getConnection();
  try {
    const fields = Object.keys(updates)
      .filter((key) => key !== 'id' && key !== 'password')
      .map((key) => `${key} = ?`)
      .join(', ');

    const values = Object.keys(updates)
      .filter((key) => key !== 'id' && key !== 'password')
      .map((key) => updates[key as keyof User]);

    if (fields.length === 0) return null;

    await connection.execute(`UPDATE users SET ${fields} WHERE id = ?`, [...values, id]);

    return getUserById(id);
  } finally {
    connection.release();
  }
};
