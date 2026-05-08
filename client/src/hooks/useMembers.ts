import { useQuery } from '@tanstack/react-query';
import { getUsersApi } from '@/api/users.api';
import { useAuth } from '@/context/AuthContext';

export const useMembers = () => {
  const { user } = useAuth();

  return useQuery({
    queryKey: ['members'],
    queryFn: getUsersApi,
    // Only fetch if user is admin (the API is admin-only)
    enabled: user?.role === 'ADMIN',
  });
};
