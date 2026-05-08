import { Request, Response } from 'express';
import { AuthRequest } from '../../middlewares/auth.middleware';
import { sendSuccess, sendError } from '../../utils/apiResponse';
import * as authService from './auth.service';

export const register = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      sendError(res, 'Name, email, and password are required.', 400);
      return;
    }

    const result = await authService.registerUser(name, email, password, role);
    sendSuccess(res, result, 'User registered successfully.', 201);
  } catch (error: any) {
    if (error.name === 'ValidationError') {
      sendError(res, error.message, 400);
      return;
    }
    sendError(res, 'Registration failed.');
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      sendError(res, 'Email and password are required.', 400);
      return;
    }

    const result = await authService.loginUser(email, password);
    sendSuccess(res, result, 'Login successful.');
  } catch (error: any) {
    if (error.name === 'ValidationError') {
      sendError(res, error.message, 400);
      return;
    }
    sendError(res, 'Login failed.');
  }
};

export const getMe = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      sendError(res, 'Not authenticated.', 401);
      return;
    }

    const user = await authService.getCurrentUser(req.user.id);
    sendSuccess(res, user, 'User profile retrieved.');
  } catch (error: any) {
    sendError(res, error.message, 400);
  }
};
