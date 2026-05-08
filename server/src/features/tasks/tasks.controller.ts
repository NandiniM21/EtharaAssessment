import { Response } from 'express';
import { AuthRequest } from '../../middlewares/auth.middleware';
import { sendSuccess, sendError } from '../../utils/apiResponse';
import * as tasksService from './tasks.service';

export const getTasks = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { projectId, status, priority } = req.query;
    const tasks = await tasksService.getAllTasks(req.user!.id, req.user!.role, {
      projectId: projectId as string,
      status: status as string,
      priority: priority as string,
    });
    sendSuccess(res, tasks, 'Tasks retrieved successfully.');
  } catch (error) {
    sendError(res, 'Failed to fetch tasks.');
  }
};

export const getTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const task = await tasksService.getTaskById(req.params.id as string);
    if (!task) {
      sendError(res, 'Task not found.', 404);
      return;
    }
    sendSuccess(res, task, 'Task retrieved successfully.');
  } catch (error) {
    sendError(res, 'Failed to fetch task.');
  }
};

export const createTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, description, status, priority, dueDate, assignedToId, projectId } = req.body;

    if (!title || !projectId) {
      sendError(res, 'Title and project ID are required.', 400);
      return;
    }

    const task = await tasksService.createTask({
      title, description, status, priority, dueDate, assignedToId, projectId,
    });
    sendSuccess(res, task, 'Task created successfully.', 201);
  } catch (error) {
    sendError(res, 'Failed to create task.');
  }
};

export const updateTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const task = await tasksService.updateTask(req.params.id as string, req.body, req.user!.id, req.user!.role);
    sendSuccess(res, task, 'Task updated successfully.');
  } catch (error: any) {
    if (error.name === 'ValidationError') {
      sendError(res, error.message, 403);
      return;
    }
    sendError(res, 'Failed to update task.');
  }
};

export const deleteTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    await tasksService.deleteTask(req.params.id as string);
    sendSuccess(res, null, 'Task deleted successfully.');
  } catch (error) {
    sendError(res, 'Failed to delete task.');
  }
};
