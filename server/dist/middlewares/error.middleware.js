"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const apiResponse_1 = require("../utils/apiResponse");
const errorHandler = (err, req, res, next) => {
    console.error('Error:', err.message);
    if (err.name === 'ValidationError') {
        (0, apiResponse_1.sendError)(res, err.message, 400);
        return;
    }
    if (err.name === 'JsonWebTokenError') {
        (0, apiResponse_1.sendError)(res, 'Invalid token.', 401);
        return;
    }
    if (err.name === 'TokenExpiredError') {
        (0, apiResponse_1.sendError)(res, 'Token expired.', 401);
        return;
    }
    (0, apiResponse_1.sendError)(res, 'Internal Server Error', 500);
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=error.middleware.js.map