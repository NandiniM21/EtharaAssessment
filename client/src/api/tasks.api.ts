import api from './axios';
import type { ApiResponse, Task, CreateTaskPayload, UpdateTaskPayload } from '@/types';

export const getTasksApi = async (filters?: { projectId?: string; status?: string; priority?: string }): Promise<Task[]> => {
  const params = new URLSearchParams();
  if (filters?.projectId) params.append('projectId', filters.projectId);
  if (filters?.status) params.append('status', filters.status);
  if (filters?.priority) params.append('priority', filters.priority);
  
  const res = await api.get<ApiResponse<Task[]>>(`/api/tasks?${params.toString()}`);
  return res.data.data;
};

export const createTaskApi = async (data: CreateTaskPayload): Promise<Task> => {
  const res = await api.post<ApiResponse<Task>>('/api/tasks', data);
  return res.data.data;
};

export const updateTaskApi = async (id: string, data: UpdateTaskPayload): Promise<Task> => {
  const res = await api.put<ApiResponse<Task>>(`/api/tasks/${id}`, data);
  return res.data.data;
};

export const deleteTaskApi = async (id: string): Promise<void> => {
  await api.delete(`/api/tasks/${id}`);
};
