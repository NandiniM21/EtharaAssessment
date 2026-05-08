import api from './axios';
import type { ApiResponse, Project, CreateProjectPayload } from '@/types';

export const getProjectsApi = async (): Promise<Project[]> => {
  const res = await api.get<ApiResponse<Project[]>>('/api/projects');
  return res.data.data;
};

export const getProjectApi = async (id: string): Promise<Project> => {
  const res = await api.get<ApiResponse<Project>>(`/api/projects/${id}`);
  return res.data.data;
};

export const createProjectApi = async (data: CreateProjectPayload): Promise<Project> => {
  const res = await api.post<ApiResponse<Project>>('/api/projects', data);
  return res.data.data;
};

export const updateProjectApi = async (id: string, data: Partial<CreateProjectPayload>): Promise<Project> => {
  const res = await api.put<ApiResponse<Project>>(`/api/projects/${id}`, data);
  return res.data.data;
};

export const deleteProjectApi = async (id: string): Promise<void> => {
  await api.delete(`/api/projects/${id}`);
};
