import prisma from '../../config/prisma';

export const getAllTasks = async (userId: string, role: string, filters?: { projectId?: string; status?: string; priority?: string }) => {
  const where: any = {};

  if (role === 'MEMBER') {
    where.assignedToId = userId;
  }

  if (filters?.projectId) where.projectId = filters.projectId;
  if (filters?.status) where.status = filters.status;
  if (filters?.priority) where.priority = filters.priority;

  return prisma.task.findMany({
    where,
    include: {
      assignedTo: { select: { id: true, name: true, email: true } },
      project: { select: { id: true, title: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
};

export const getTaskById = async (id: string) => {
  return prisma.task.findUnique({
    where: { id },
    include: {
      assignedTo: { select: { id: true, name: true, email: true } },
      project: { select: { id: true, title: true } },
    },
  });
};

export const createTask = async (data: {
  title: string;
  description?: string;
  status?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
  priority?: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  dueDate?: string;
  assignedToId?: string;
  projectId: string;
}) => {
  return prisma.task.create({
    data: {
      title: data.title,
      description: data.description,
      status: data.status || 'PENDING',
      priority: data.priority || 'MEDIUM',
      dueDate: data.dueDate ? new Date(data.dueDate) : null,
      assignedToId: data.assignedToId || null,
      projectId: data.projectId,
    },
    include: {
      assignedTo: { select: { id: true, name: true, email: true } },
      project: { select: { id: true, title: true } },
    },
  });
};

export const updateTask = async (id: string, data: any, userId: string, role: string) => {
  // Members can only update status
  if (role === 'MEMBER') {
    const task = await prisma.task.findUnique({ where: { id } });
    if (!task || task.assignedToId !== userId) {
      throw Object.assign(new Error('You can only update tasks assigned to you.'), { name: 'ValidationError' });
    }

    return prisma.task.update({
      where: { id },
      data: { status: data.status },
      include: {
        assignedTo: { select: { id: true, name: true, email: true } },
        project: { select: { id: true, title: true } },
      },
    });
  }

  // Admin can update everything
  const updateData: any = {};
  if (data.title !== undefined) updateData.title = data.title;
  if (data.description !== undefined) updateData.description = data.description;
  if (data.status !== undefined) updateData.status = data.status;
  if (data.priority !== undefined) updateData.priority = data.priority;
  if (data.dueDate !== undefined) updateData.dueDate = data.dueDate ? new Date(data.dueDate) : null;
  if (data.assignedToId !== undefined) updateData.assignedToId = data.assignedToId || null;
  if (data.projectId !== undefined) updateData.projectId = data.projectId;

  return prisma.task.update({
    where: { id },
    data: updateData,
    include: {
      assignedTo: { select: { id: true, name: true, email: true } },
      project: { select: { id: true, title: true } },
    },
  });
};

export const deleteTask = async (id: string) => {
  return prisma.task.delete({ where: { id } });
};
