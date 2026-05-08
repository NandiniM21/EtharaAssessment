import { Response } from 'express';
import { AuthRequest } from '../../middlewares/auth.middleware';
import { sendSuccess, sendError } from '../../utils/apiResponse';
import * as projectsService from './projects.service';

export const getProjects = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const projects = await projectsService.getAllProjects(req.user!.id, req.user!.role);

    const projectsWithStats = projects.map((project) => ({
      ...project,
      taskCount: project.tasks.length,
      completedCount: project.tasks.filter((t) => t.status === 'COMPLETED').length,
      progress: project.tasks.length > 0
        ? Math.round((project.tasks.filter((t) => t.status === 'COMPLETED').length / project.tasks.length) * 100)
        : 0,
    }));

    sendSuccess(res, projectsWithStats, 'Projects retrieved successfully.');
  } catch (error) {
    sendError(res, 'Failed to fetch projects.');
  }
};

export const getProject = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const project = await projectsService.getProjectById(req.params.id as string);
    if (!project) {
      sendError(res, 'Project not found.', 404);
      return;
    }
    sendSuccess(res, project, 'Project retrieved successfully.');
  } catch (error) {
    sendError(res, 'Failed to fetch project.');
  }
};

export const createProject = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, description } = req.body;
    if (!title) {
      sendError(res, 'Project title is required.', 400);
      return;
    }

    const project = await projectsService.createProject(title, description, req.user!.id);
    sendSuccess(res, project, 'Project created successfully.', 201);
  } catch (error) {
    sendError(res, 'Failed to create project.');
  }
};

export const updateProject = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, description } = req.body;
    const project = await projectsService.updateProject(req.params.id as string, { title, description });
    sendSuccess(res, project, 'Project updated successfully.');
  } catch (error) {
    sendError(res, 'Failed to update project.');
  }
};

export const deleteProject = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    await projectsService.deleteProject(req.params.id as string);
    sendSuccess(res, null, 'Project deleted successfully.');
  } catch (error) {
    sendError(res, 'Failed to delete project.');
  }
};
