import { Router } from 'express';
import { getTasks, getTask, createTask, updateTask, deleteTask } from './tasks.controller';
import { authenticate } from '../../middlewares/auth.middleware';
import { requireRole } from '../../middlewares/role.middleware';

const router = Router();

router.use(authenticate);

router.get('/', getTasks);
router.get('/:id', getTask);
router.post('/', requireRole('ADMIN'), createTask);
router.put('/:id', updateTask);
router.delete('/:id', requireRole('ADMIN'), deleteTask);

export default router;
