import { Request, Response } from 'express';
import { createUser, getUserByEmail } from '../models/user';
import { createAccount } from '../models/account';
import { comparePassword } from '../utils/auth';
import { generateToken } from '../utils/auth';
import { successResponse, errorResponse } from '../utils/response';
import { AuthRequest } from '../middleware/auth';

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password, first_name, last_name } = req.body;

    if (!email || !password || !first_name || !last_name) {
      res.status(400).json(errorResponse(400, 'Missing required fields'));
      return;
    }

    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      res.status(400).json(errorResponse(400, 'Email already registered'));
      return;
    }

    const user = await createUser({ email, password, first_name, last_name });
    
    // Create default checking account
    await createAccount(user.id, 'checking');

    const token = generateToken(user.id);

    res.status(201).json(
      successResponse(201, 'User registered successfully', {
        user: { ...user, password: '' },
        token,
      })
    );
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json(errorResponse(500, 'Registration failed'));
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json(errorResponse(400, 'Email and password required'));
      return;
    }

    const user = await getUserByEmail(email);
    if (!user) {
      res.status(401).json(errorResponse(401, 'Invalid email or password'));
      return;
    }

    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      res.status(401).json(errorResponse(401, 'Invalid email or password'));
      return;
    }

    const token = generateToken(user.id);

    res.json(
      successResponse(200, 'Login successful', {
        user: { ...user, password: '' },
        token,
      })
    );
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json(errorResponse(500, 'Login failed'));
  }
};

export const getCurrentUser = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { getUserById } = await import('../models/user');
    const user = await getUserById(req.userId!);

    if (!user) {
      res.status(404).json(errorResponse(404, 'User not found'));
      return;
    }

    res.json(
      successResponse(200, 'User retrieved successfully', {
        ...user,
        password: '',
      })
    );
  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json(errorResponse(500, 'Failed to retrieve user'));
  }
};
