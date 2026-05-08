"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const env_1 = require("./config/env");
const start = async () => {
    try {
        app_1.default.listen(env_1.env.PORT, () => {
            console.log(`🚀 Flowbit API running on http://localhost:${env_1.env.PORT}`);
            console.log(`📋 Environment: ${env_1.env.NODE_ENV}`);
        });
    }
    catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};
start();
//# sourceMappingURL=server.js.map