import api from './axios';
import type { ApiResponse, AuthResponse, LoginPayload, RegisterPayload, User } from '@/types';

export const loginApi = async (data: LoginPayload): Promise<AuthResponse> => {
  const res = await api.post<ApiResponse<AuthResponse>>('/api/auth/login', data);
  return res.data.data;
};

export const registerApi = async (data: RegisterPayload): Promise<AuthResponse> => {
  const res = await api.post<ApiResponse<AuthResponse>>('/api/auth/register', data);
  return res.data.data;
};

export const getMeApi = async (): Promise<User> => {
  const res = await api.get<ApiResponse<User>>('/api/auth/me');
  return res.data.data;
};
