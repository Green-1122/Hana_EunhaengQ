import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/auth';
import { errorResponse } from '../utils/response';

export interface AuthRequest extends Request {
  userId?: string;
  user?: any;
}

export const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction): void => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      res.status(401).json(errorResponse(401, 'No token provided'));
      return;
    }

    const decoded = verifyToken(token);

    if (!decoded) {
      res.status(401).json(errorResponse(401, 'Invalid or expired token'));
      return;
    }

    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json(errorResponse(401, 'Authentication failed'));
  }
};

export const errorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('Error:', error);

  const statusCode = error.statusCode || 500;
  const message = error.message || 'Internal server error';

  res.status(statusCode).json(errorResponse(statusCode, message));
};
