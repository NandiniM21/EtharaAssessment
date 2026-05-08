import { Router } from 'express';
import { getProjects, getProject, createProject, updateProject, deleteProject } from './projects.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRole } from '../../middlewares/role.middleware';

const router = Router();

router.use(authenticate);

router.get('/', getProjects);
router.get('/:id', getProject);
router.post('/', requireRole('ADMIN'), createProject);
router.put('/:id', requireRole('ADMIN'), updateProject);
router.delete('/:id', requireRole('ADMIN'), deleteProject);

export default router;
