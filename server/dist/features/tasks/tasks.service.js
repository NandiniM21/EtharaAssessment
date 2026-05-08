"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTask = exports.updateTask = exports.createTask = exports.getTaskById = exports.getAllTasks = void 0;
const prisma_1 = __importDefault(require("../../config/prisma"));
const getAllTasks = async (userId, role, filters) => {
    const where = {};
    if (role === 'MEMBER') {
        where.assignedToId = userId;
    }
    if (filters?.projectId)
        where.projectId = filters.projectId;
    if (filters?.status)
        where.status = filters.status;
    if (filters?.priority)
        where.priority = filters.priority;
    return prisma_1.default.task.findMany({
        where,
        include: {
            assignedTo: { select: { id: true, name: true, email: true } },
            project: { select: { id: true, title: true } },
        },
        orderBy: { createdAt: 'desc' },
    });
};
exports.getAllTasks = getAllTasks;
const getTaskById = async (id) => {
    return prisma_1.default.task.findUnique({
        where: { id },
        include: {
            assignedTo: { select: { id: true, name: true, email: true } },
            project: { select: { id: true, title: true } },
        },
    });
};
exports.getTaskById = getTaskById;
const createTask = async (data) => {
    return prisma_1.default.task.create({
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
exports.createTask = createTask;
const updateTask = async (id, data, userId, role) => {
    // Members can only update status
    if (role === 'MEMBER') {
        const task = await prisma_1.default.task.findUnique({ where: { id } });
        if (!task || task.assignedToId !== userId) {
            throw Object.assign(new Error('You can only update tasks assigned to you.'), { name: 'ValidationError' });
        }
        return prisma_1.default.task.update({
            where: { id },
            data: { status: data.status },
            include: {
                assignedTo: { select: { id: true, name: true, email: true } },
                project: { select: { id: true, title: true } },
            },
        });
    }
    // Admin can update everything
    const updateData = {};
    if (data.title !== undefined)
        updateData.title = data.title;
    if (data.description !== undefined)
        updateData.description = data.description;
    if (data.status !== undefined)
        updateData.status = data.status;
    if (data.priority !== undefined)
        updateData.priority = data.priority;
    if (data.dueDate !== undefined)
        updateData.dueDate = data.dueDate ? new Date(data.dueDate) : null;
    if (data.assignedToId !== undefined)
        updateData.assignedToId = data.assignedToId || null;
    if (data.projectId !== undefined)
        updateData.projectId = data.projectId;
    return prisma_1.default.task.update({
        where: { id },
        data: updateData,
        include: {
            assignedTo: { select: { id: true, name: true, email: true } },
            project: { select: { id: true, title: true } },
        },
    });
};
exports.updateTask = updateTask;
const deleteTask = async (id) => {
    return prisma_1.default.task.delete({ where: { id } });
};
exports.deleteTask = deleteTask;
//# sourceMappingURL=tasks.service.js.map