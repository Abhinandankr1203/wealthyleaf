import { Router } from 'express';
import { getInvestments, getInvestmentById } from '../controllers/investments.js';

const router = Router();

router.get('/', getInvestments);
router.get('/:id', getInvestmentById);

export default router;
