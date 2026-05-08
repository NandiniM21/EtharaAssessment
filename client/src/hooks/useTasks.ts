import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTasksApi, createTaskApi, updateTaskApi, deleteTaskApi } from '@/api/tasks.api';
import type { CreateTaskPayload, UpdateTaskPayload } from '@/types';

export const useTasks = (filters?: { projectId?: string; status?: string; priority?: string }) => {
  return useQuery({
    queryKey: ['tasks', filters],
    queryFn: () => getTasksApi(filters),
  });
};

export const useCreateTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateTaskPayload) => createTaskApi(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
};

export const useUpdateTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTaskPayload }) => updateTaskApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
};

export const useDeleteTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteTaskApi(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] });
      queryClient.invalidateQueries({ queryKey: ['projects'] });
    },
  });
};
