import prisma from '../../config/prisma';

export const getAllProjects = async (userId: string, role: string) => {
  if (role === 'ADMIN') {
    return prisma.project.findMany({
      include: {
        createdBy: { select: { id: true, name: true, email: true } },
        tasks: { select: { id: true, status: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Members see only projects with tasks assigned to them
  return prisma.project.findMany({
    where: {
      tasks: { some: { assignedToId: userId } },
    },
    include: {
      createdBy: { select: { id: true, name: true, email: true } },
      tasks: {
        where: { assignedToId: userId },
        select: { id: true, status: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
};

export const getProjectById = async (id: string) => {
  return prisma.project.findUnique({
    where: { id },
    include: {
      createdBy: { select: { id: true, name: true, email: true } },
      tasks: {
        include: {
          assignedTo: { select: { id: true, name: true, email: true } },
        },
      },
    },
  });
};

export const createProject = async (title: string, description: string | undefined, createdById: string) => {
  return prisma.project.create({
    data: { title, description, createdById },
    include: {
      createdBy: { select: { id: true, name: true, email: true } },
      tasks: { select: { id: true, status: true } },
    },
  });
};

export const updateProject = async (id: string, data: { title?: string; description?: string }) => {
  return prisma.project.update({
    where: { id },
    data,
    include: {
      createdBy: { select: { id: true, name: true, email: true } },
      tasks: { select: { id: true, status: true } },
    },
  });
};

export const deleteProject = async (id: string) => {
  return prisma.project.delete({ where: { id } });
};
