import { Router } from 'express';
import { getBrokerDashboard, getBrokerClients, getBrokerClientById, getBrokerLeads, addBrokerLead, deleteBrokerLead } from '../controllers/broker.js';

const router = Router();

router.get('/dashboard', getBrokerDashboard);
router.get('/clients', getBrokerClients);
router.get('/clients/:id', getBrokerClientById);
router.get('/leads', getBrokerLeads);
router.post('/leads', addBrokerLead);
router.delete('/leads/:id', deleteBrokerLead);

export default router;
