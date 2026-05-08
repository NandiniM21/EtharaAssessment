import api from './axios';
import type { ApiResponse, Member } from '@/types';

export const getUsersApi = async (): Promise<Member[]> => {
  const res = await api.get<ApiResponse<Member[]>>('/api/users');
  return res.data.data;
};

export const deleteUserApi = async (id: string): Promise<void> => {
  await api.delete(`/api/users/${id}`);
};
