"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getUserById = exports.getAllUsers = void 0;
const prisma_1 = __importDefault(require("../../config/prisma"));
const getAllUsers = async () => {
    return prisma_1.default.user.findMany({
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
exports.getAllUsers = getAllUsers;
const getUserById = async (id) => {
    return prisma_1.default.user.findUnique({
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
exports.getUserById = getUserById;
const updateUser = async (id, data) => {
    return prisma_1.default.user.update({
        where: { id },
        data,
        select: { id: true, name: true, email: true, role: true, createdAt: true },
    });
};
exports.updateUser = updateUser;
const deleteUser = async (id) => {
    return prisma_1.default.user.delete({ where: { id } });
};
exports.deleteUser = deleteUser;
//# sourceMappingURL=users.service.js.map