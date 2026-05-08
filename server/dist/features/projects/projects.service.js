"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProject = exports.updateProject = exports.createProject = exports.getProjectById = exports.getAllProjects = void 0;
const prisma_1 = __importDefault(require("../../config/prisma"));
const getAllProjects = async (userId, role) => {
    if (role === 'ADMIN') {
        return prisma_1.default.project.findMany({
            include: {
                createdBy: { select: { id: true, name: true, email: true } },
                tasks: { select: { id: true, status: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    // Members see only projects with tasks assigned to them
    return prisma_1.default.project.findMany({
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
exports.getAllProjects = getAllProjects;
const getProjectById = async (id) => {
    return prisma_1.default.project.findUnique({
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
exports.getProjectById = getProjectById;
const createProject = async (title, description, createdById) => {
    return prisma_1.default.project.create({
        data: { title, description, createdById },
        include: {
            createdBy: { select: { id: true, name: true, email: true } },
            tasks: { select: { id: true, status: true } },
        },
    });
};
exports.createProject = createProject;
const updateProject = async (id, data) => {
    return prisma_1.default.project.update({
        where: { id },
        data,
        include: {
            createdBy: { select: { id: true, name: true, email: true } },
            tasks: { select: { id: true, status: true } },
        },
    });
};
exports.updateProject = updateProject;
const deleteProject = async (id) => {
    return prisma_1.default.project.delete({ where: { id } });
};
exports.deleteProject = deleteProject;
//# sourceMappingURL=projects.service.js.map