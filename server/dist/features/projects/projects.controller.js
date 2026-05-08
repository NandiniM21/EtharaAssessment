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
exports.deleteProject = exports.updateProject = exports.createProject = exports.getProject = exports.getProjects = void 0;
const apiResponse_1 = require("../../utils/apiResponse");
const projectsService = __importStar(require("./projects.service"));
const getProjects = async (req, res) => {
    try {
        const projects = await projectsService.getAllProjects(req.user.id, req.user.role);
        const projectsWithStats = projects.map((project) => ({
            ...project,
            taskCount: project.tasks.length,
            completedCount: project.tasks.filter((t) => t.status === 'COMPLETED').length,
            progress: project.tasks.length > 0
                ? Math.round((project.tasks.filter((t) => t.status === 'COMPLETED').length / project.tasks.length) * 100)
                : 0,
        }));
        (0, apiResponse_1.sendSuccess)(res, projectsWithStats, 'Projects retrieved successfully.');
    }
    catch (error) {
        (0, apiResponse_1.sendError)(res, 'Failed to fetch projects.');
    }
};
exports.getProjects = getProjects;
const getProject = async (req, res) => {
    try {
        const project = await projectsService.getProjectById(req.params.id);
        if (!project) {
            (0, apiResponse_1.sendError)(res, 'Project not found.', 404);
            return;
        }
        (0, apiResponse_1.sendSuccess)(res, project, 'Project retrieved successfully.');
    }
    catch (error) {
        (0, apiResponse_1.sendError)(res, 'Failed to fetch project.');
    }
};
exports.getProject = getProject;
const createProject = async (req, res) => {
    try {
        const { title, description } = req.body;
        if (!title) {
            (0, apiResponse_1.sendError)(res, 'Project title is required.', 400);
            return;
        }
        const project = await projectsService.createProject(title, description, req.user.id);
        (0, apiResponse_1.sendSuccess)(res, project, 'Project created successfully.', 201);
    }
    catch (error) {
        (0, apiResponse_1.sendError)(res, 'Failed to create project.');
    }
};
exports.createProject = createProject;
const updateProject = async (req, res) => {
    try {
        const { title, description } = req.body;
        const project = await projectsService.updateProject(req.params.id, { title, description });
        (0, apiResponse_1.sendSuccess)(res, project, 'Project updated successfully.');
    }
    catch (error) {
        (0, apiResponse_1.sendError)(res, 'Failed to update project.');
    }
};
exports.updateProject = updateProject;
const deleteProject = async (req, res) => {
    try {
        await projectsService.deleteProject(req.params.id);
        (0, apiResponse_1.sendSuccess)(res, null, 'Project deleted successfully.');
    }
    catch (error) {
        (0, apiResponse_1.sendError)(res, 'Failed to delete project.');
    }
};
exports.deleteProject = deleteProject;
//# sourceMappingURL=projects.controller.js.map