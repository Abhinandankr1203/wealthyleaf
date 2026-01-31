import { brokerMetrics, commissionHistory, brokerClients, brokerLeads } from '../data.js';
export const getBrokerDashboard = (req, res) => {
    res.json({
        metrics: brokerMetrics,
        commissionHistory: commissionHistory,
    });
};
export const getBrokerClients = (req, res) => {
    res.json(brokerClients);
};
export const getBrokerClientById = (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: 'Client ID is required' });
    }
    const client = brokerClients.find((c) => c.id === parseInt(id, 10));
    if (client) {
        res.json(client);
    }
    else {
        res.status(404).json({ message: 'Client not found' });
    }
};
export const getBrokerLeads = (req, res) => {
    res.json(brokerLeads);
};
export const addBrokerLead = (req, res) => {
    const newLead = req.body;
    if (!newLead || !newLead.name || !newLead.email) {
        return res.status(400).json({ message: 'Lead name and email are required' });
    }
    const lead = { ...newLead, id: brokerLeads.length + 1 };
    brokerLeads.push(lead);
    res.status(201).json(lead);
};
export const deleteBrokerLead = (req, res) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).json({ message: 'Lead ID is required' });
    }
    const index = brokerLeads.findIndex((lead) => lead.id === parseInt(id, 10));
    if (index !== -1) {
        brokerLeads.splice(index, 1);
        res.status(204).send();
    }
    else {
        res.status(404).json({ message: 'Lead not found' });
    }
};
