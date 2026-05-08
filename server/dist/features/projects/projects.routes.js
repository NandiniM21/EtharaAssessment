"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const projects_controller_1 = require("./projects.controller");
const auth_middleware_1 = require("../../middlewares/auth.middleware");
const role_middleware_1 = require("../../middlewares/role.middleware");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.authenticate);
router.get('/', projects_controller_1.getProjects);
router.get('/:id', projects_controller_1.getProject);
router.post('/', (0, role_middleware_1.requireRole)('ADMIN'), projects_controller_1.createProject);
router.put('/:id', (0, role_middleware_1.requireRole)('ADMIN'), projects_controller_1.updateProject);
router.delete('/:id', (0, role_middleware_1.requireRole)('ADMIN'), projects_controller_1.deleteProject);
exports.default = router;
//# sourceMappingURL=projects.routes.js.map