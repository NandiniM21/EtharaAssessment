import prisma from '../../config/prisma';

export const getAllUsers = async () => {
  return prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      assignedTasks: { select: { id: true, status: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
};

export const getUserById = async (id: string) => {
  return prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      assignedTasks: {
        include: {
          project: { select: { id: true, title: true } },
        },
      },
    },
  });
};

export const updateUser = async (id: string, data: { name?: string; role?: 'ADMIN' | 'MEMBER' }) => {
  return prisma.user.update({
    where: { id },
    data,
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });
};

export const deleteUser = async (id: string) => {
  return prisma.user.delete({ where: { id } });
};
