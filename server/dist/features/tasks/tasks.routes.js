"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const tasks_controller_1 = require("./tasks.controller");
const auth_middleware_1 = require("../../middlewares/auth.middleware");
const role_middleware_1 = require("../../middlewares/role.middleware");
const router = (0, express_1.Router)();
router.use(auth_middleware_1.authenticate);
router.get('/', tasks_controller_1.getTasks);
router.get('/:id', tasks_controller_1.getTask);
router.post('/', (0, role_middleware_1.requireRole)('ADMIN'), tasks_controller_1.createTask);
router.put('/:id', tasks_controller_1.updateTask);
router.delete('/:id', (0, role_middleware_1.requireRole)('ADMIN'), tasks_controller_1.deleteTask);
exports.default = router;
//# sourceMappingURL=tasks.routes.js.map