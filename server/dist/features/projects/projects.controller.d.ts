import { Response } from 'express';
import { AuthRequest } from '../../middlewares/auth.middleware';
export declare const getProjects: (req: AuthRequest, res: Response) => Promise<void>;
export declare const getProject: (req: AuthRequest, res: Response) => Promise<void>;
export declare const createProject: (req: AuthRequest, res: Response) => Promise<void>;
export declare const updateProject: (req: AuthRequest, res: Response) => Promise<void>;
export declare const deleteProject: (req: AuthRequest, res: Response) => Promise<void>;
//# sourceMappingURL=projects.controller.d.ts.map