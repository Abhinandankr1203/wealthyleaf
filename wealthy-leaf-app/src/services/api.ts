import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
});

export const login = async (email: string, password: string) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

export const register = async (userData: any) => {
  const response = await api.post('/auth/register', userData);
  return response.data;
};

export const getInvestments = async () => {
    const response = await api.get('/investments');
    return response.data;
};

export const getInvestmentById = async (id: string) => {
    const response = await api.get(`/investments/${id}`);
    return response.data;
};

export const getAdminDashboard = async () => {
    const response = await api.get('/admin/dashboard');
    return response.data;
};

export const getBrokerDashboard = async () => {
  const response = await api.get('/broker/dashboard');
  return response.data;
};

export const getBrokerLeads = async () => {
  const response = await api.get('/broker/leads');
  return response.data;
};

export const addBrokerLead = async (lead: any) => {
  const response = await api.post('/broker/leads', lead);
  return response.data;
};

export const deleteBrokerLead = async (id: number) => {
    const response = await api.delete(`/broker/leads/${id}`);
    return response.data;
};

export const getBrokerClients = async () => {
    const response = await api.get('/broker/clients');
    return response.data;
};

export const getPlatformUsers = async () => {
  const response = await api.get('/admin/users');
  return response.data;
};

export const deleteUser = async (id: number) => {
  const response = await api.delete(`/admin/users/${id}`);
  return response.data;
};