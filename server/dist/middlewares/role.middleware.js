"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireRole = void 0;
const apiResponse_1 = require("../utils/apiResponse");
const requireRole = (...roles) => {
    return (req, res, next) => {
        if (!req.user) {
            (0, apiResponse_1.sendError)(res, 'Authentication required.', 401);
            return;
        }
        if (!roles.includes(req.user.role)) {
            (0, apiResponse_1.sendError)(res, 'Access denied. Insufficient permissions.', 403);
            return;
        }
        next();
    };
};
exports.requireRole = requireRole;
//# sourceMappingURL=role.middleware.js.map