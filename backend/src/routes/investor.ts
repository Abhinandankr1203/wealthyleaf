import { Router } from 'express';
import { getInvestorDashboard } from '../controllers/investor.js';

const router = Router();

router.get('/dashboard', getInvestorDashboard);

export default router;
