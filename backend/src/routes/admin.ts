import { Router } from 'express';
import { getAdminDashboard, getPlatformUsers, deleteUser } from '../controllers/admin.js';

const router = Router();

router.get('/dashboard', getAdminDashboard);
router.get('/users', getPlatformUsers);
router.delete('/users/:id', deleteUser);

export default router;
