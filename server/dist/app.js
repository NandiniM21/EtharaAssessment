"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const env_1 = require("./config/env");
const error_middleware_1 = require("./middlewares/error.middleware");
// Routes
const auth_routes_1 = __importDefault(require("./features/auth/auth.routes"));
const projects_routes_1 = __importDefault(require("./features/projects/projects.routes"));
const tasks_routes_1 = __importDefault(require("./features/tasks/tasks.routes"));
const users_routes_1 = __importDefault(require("./features/users/users.routes"));
const app = (0, express_1.default)();
// Middleware
app.use((0, cors_1.default)({ origin: env_1.env.CLIENT_URL, credentials: true }));
app.use(express_1.default.json());
// API Routes
app.use('/api/auth', auth_routes_1.default);
app.use('/api/projects', projects_routes_1.default);
app.use('/api/tasks', tasks_routes_1.default);
app.use('/api/users', users_routes_1.default);
// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Flowbit API is running' });
});
// Error handler
app.use(error_middleware_1.errorHandler);
exports.default = app;
//# sourceMappingURL=app.js.map