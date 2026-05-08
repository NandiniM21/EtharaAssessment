"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getUser = exports.getUsers = void 0;
const apiResponse_1 = require("../../utils/apiResponse");
const usersService = __importStar(require("./users.service"));
const getUsers = async (req, res) => {
    try {
        const users = await usersService.getAllUsers();
        const usersWithStats = users.map((user) => ({
            ...user,
            taskCount: user.assignedTasks.length,
            completedCount: user.assignedTasks.filter((t) => t.status === 'COMPLETED').length,
        }));
        (0, apiResponse_1.sendSuccess)(res, usersWithStats, 'Users retrieved successfully.');
    }
    catch (error) {
        (0, apiResponse_1.sendError)(res, 'Failed to fetch users.');
    }
};
exports.getUsers = getUsers;
const getUser = async (req, res) => {
    try {
        const user = await usersService.getUserById(req.params.id);
        if (!user) {
            (0, apiResponse_1.sendError)(res, 'User not found.', 404);
            return;
        }
        (0, apiResponse_1.sendSuccess)(res, user, 'User retrieved successfully.');
    }
    catch (error) {
        (0, apiResponse_1.sendError)(res, 'Failed to fetch user.');
    }
};
exports.getUser = getUser;
const updateUser = async (req, res) => {
    try {
        const { name, role } = req.body;
        const user = await usersService.updateUser(req.params.id, { name, role });
        (0, apiResponse_1.sendSuccess)(res, user, 'User updated successfully.');
    }
    catch (error) {
        (0, apiResponse_1.sendError)(res, 'Failed to update user.');
    }
};
exports.updateUser = updateUser;
const deleteUser = async (req, res) => {
    try {
        await usersService.deleteUser(req.params.id);
        (0, apiResponse_1.sendSuccess)(res, null, 'User deleted successfully.');
    }
    catch (error) {
        (0, apiResponse_1.sendError)(res, 'Failed to delete user.');
    }
};
exports.deleteUser = deleteUser;
//# sourceMappingURL=users.controller.js.map