import React, { useState, useEffect } from 'react';
import { getBrokerLeads, addBrokerLead, deleteBrokerLead } from './services/api';

interface Lead {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: string;
  lastContacted: string;
}

const LeadsTable: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [newLead, setNewLead] = useState({ name: '', email: '', phone: '', status: 'New', lastContacted: new Date().toISOString().split('T')[0] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const data = await getBrokerLeads();
        setLeads(data);
      } catch (err) {
        setError('Failed to fetch leads. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchLeads();
  }, []);

  const handleAddLead = async () => {
    try {
      const newLeadData = await addBrokerLead(newLead);
      setLeads([...leads, newLeadData]);
      setNewLead({ name: '', email: '', phone: '', status: 'New', lastContacted: new Date().toISOString().split('T')[0] });
    } catch (err) {
      setError('Failed to add lead. Please try again.');
    }
  };

  const handleDeleteLead = async (id: number) => {
    try {
      await deleteBrokerLead(id);
      setLeads(leads.filter(lead => lead.id !== id));
    } catch (err) {
      setError('Failed to delete lead. Please try again.');
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <div className="card shadow mb-4">
      <div className="card-header py-3">
        <h6 className="m-0 font-weight-bold text-primary">Manage Leads</h6>
      </div>
      <div className="card-body">
        <div className="table-responsive">
          <table className="table table-bordered" width="100%" cellSpacing="0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Status</th>
                <th>Last Contacted</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leads.map(lead => (
                <tr key={lead.id}>
                  <td>{lead.name}</td>
                  <td>{lead.email}</td>
                  <td>{lead.phone}</td>
                  <td>{lead.status}</td>
                  <td>{lead.lastContacted}</td>
                  <td>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDeleteLead(lead.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td><input type="text" className="form-control" placeholder="Name" value={newLead.name} onChange={e => setNewLead({ ...newLead, name: e.target.value })} /></td>
                <td><input type="email" className="form-control" placeholder="Email" value={newLead.email} onChange={e => setNewLead({ ...newLead, email: e.target.value })} /></td>
                <td><input type="text" className="form-control" placeholder="Phone" value={newLead.phone} onChange={e => setNewLead({ ...newLead, phone: e.target.value })} /></td>
                <td>
                  <select className="form-select" value={newLead.status} onChange={e => setNewLead({ ...newLead, status: e.target.value })}>
                    <option>New</option>
                    <option>Contacted</option>
                    <option>Converted</option>
                  </select>
                </td>
                <td><input type="date" className="form-control" value={newLead.lastContacted} onChange={e => setNewLead({ ...newLead, lastContacted: e.target.value })}/></td>
                <td><button className="btn btn-sm btn-success" onClick={handleAddLead}>Add Lead</button></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

export default LeadsTable;
