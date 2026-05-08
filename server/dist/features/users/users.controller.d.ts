import { Response } from 'express';
import { AuthRequest } from '../../middlewares/auth.middleware';
export declare const getUsers: (req: AuthRequest, res: Response) => Promise<void>;
export declare const getUser: (req: AuthRequest, res: Response) => Promise<void>;
export declare const updateUser: (req: AuthRequest, res: Response) => Promise<void>;
export declare const deleteUser: (req: AuthRequest, res: Response) => Promise<void>;
//# sourceMappingURL=users.controller.d.ts.map