import { Response } from 'express';
import { AuthRequest } from '../../middlewares/auth.middleware';
import { sendSuccess, sendError } from '../../utils/apiResponse';
import * as usersService from './users.service';

export const getUsers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const users = await usersService.getAllUsers();

    const usersWithStats = users.map((user) => ({
      ...user,
      taskCount: user.assignedTasks.length,
      completedCount: user.assignedTasks.filter((t) => t.status === 'COMPLETED').length,
    }));

    sendSuccess(res, usersWithStats, 'Users retrieved successfully.');
  } catch (error) {
    sendError(res, 'Failed to fetch users.');
  }
};

export const getUser = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const user = await usersService.getUserById(req.params.id as string);
    if (!user) {
      sendError(res, 'User not found.', 404);
      return;
    }
    sendSuccess(res, user, 'User retrieved successfully.');
  } catch (error) {
    sendError(res, 'Failed to fetch user.');
  }
};

export const updateUser = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, role } = req.body;
    const user = await usersService.updateUser(req.params.id as string, { name, role });
    sendSuccess(res, user, 'User updated successfully.');
  } catch (error) {
    sendError(res, 'Failed to update user.');
  }
};

export const deleteUser = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    await usersService.deleteUser(req.params.id as string);
    sendSuccess(res, null, 'User deleted successfully.');
  } catch (error) {
    sendError(res, 'Failed to delete user.');
  }
};
