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
exports.deleteTask = exports.updateTask = exports.createTask = exports.getTask = exports.getTasks = void 0;
const apiResponse_1 = require("../../utils/apiResponse");
const tasksService = __importStar(require("./tasks.service"));
const getTasks = async (req, res) => {
    try {
        const { projectId, status, priority } = req.query;
        const tasks = await tasksService.getAllTasks(req.user.id, req.user.role, {
            projectId: projectId,
            status: status,
            priority: priority,
        });
        (0, apiResponse_1.sendSuccess)(res, tasks, 'Tasks retrieved successfully.');
    }
    catch (error) {
        (0, apiResponse_1.sendError)(res, 'Failed to fetch tasks.');
    }
};
exports.getTasks = getTasks;
const getTask = async (req, res) => {
    try {
        const task = await tasksService.getTaskById(req.params.id);
        if (!task) {
            (0, apiResponse_1.sendError)(res, 'Task not found.', 404);
            return;
        }
        (0, apiResponse_1.sendSuccess)(res, task, 'Task retrieved successfully.');
    }
    catch (error) {
        (0, apiResponse_1.sendError)(res, 'Failed to fetch task.');
    }
};
exports.getTask = getTask;
const createTask = async (req, res) => {
    try {
        const { title, description, status, priority, dueDate, assignedToId, projectId } = req.body;
        if (!title || !projectId) {
            (0, apiResponse_1.sendError)(res, 'Title and project ID are required.', 400);
            return;
        }
        const task = await tasksService.createTask({
            title, description, status, priority, dueDate, assignedToId, projectId,
        });
        (0, apiResponse_1.sendSuccess)(res, task, 'Task created successfully.', 201);
    }
    catch (error) {
        (0, apiResponse_1.sendError)(res, 'Failed to create task.');
    }
};
exports.createTask = createTask;
const updateTask = async (req, res) => {
    try {
        const task = await tasksService.updateTask(req.params.id, req.body, req.user.id, req.user.role);
        (0, apiResponse_1.sendSuccess)(res, task, 'Task updated successfully.');
    }
    catch (error) {
        if (error.name === 'ValidationError') {
            (0, apiResponse_1.sendError)(res, error.message, 403);
            return;
        }
        (0, apiResponse_1.sendError)(res, 'Failed to update task.');
    }
};
exports.updateTask = updateTask;
const deleteTask = async (req, res) => {
    try {
        await tasksService.deleteTask(req.params.id);
        (0, apiResponse_1.sendSuccess)(res, null, 'Task deleted successfully.');
    }
    catch (error) {
        (0, apiResponse_1.sendError)(res, 'Failed to delete task.');
    }
};
exports.deleteTask = deleteTask;
//# sourceMappingURL=tasks.controller.js.map