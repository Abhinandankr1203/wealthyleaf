import React, { useState } from 'react';

interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalAUM: number;
  monthlyAUM: number;
  riskProfile: 'Conservative' | 'Moderate' | 'Aggressive';
  joinDate: string;
  activeSIPs: number;
  totalFunds: number;
  lastActivity: string;
  kycStatus: 'Completed' | 'Pending' | 'In Progress';
  preferredCategories: string[];
}

const ClientManagementPage: React.FC = () => {
  const [clients] = useState<Client[]>([
    {
      id: '1',
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@email.com',
      phone: '+91 98765 43210',
      totalAUM: 250000,
      monthlyAUM: 15000,
      riskProfile: 'Moderate',
      joinDate: '2023-01-15',
      activeSIPs: 4,
      totalFunds: 6,
      lastActivity: '2024-10-28',
      kycStatus: 'Completed',
      preferredCategories: ['Large Cap', 'ELSS', 'Hybrid']
    },
    {
      id: '2',
      name: 'Priya Sharma',
      email: 'priya.sharma@email.com',
      phone: '+91 87654 32109',
      totalAUM: 180000,
      monthlyAUM: 12000,
      riskProfile: 'Aggressive',
      joinDate: '2023-03-20',
      activeSIPs: 3,
      totalFunds: 5,
      lastActivity: '2024-10-27',
      kycStatus: 'Completed',
      preferredCategories: ['Small Cap', 'Mid Cap', 'Flexi Cap']
    },
    {
      id: '3',
      name: 'Amit Patel',
      email: 'amit.patel@email.com',
      phone: '+91 76543 21098',
      totalAUM: 95000,
      monthlyAUM: 8000,
      riskProfile: 'Conservative',
      joinDate: '2023-06-10',
      activeSIPs: 2,
      totalFunds: 3,
      lastActivity: '2024-10-25',
      kycStatus: 'Pending',
      preferredCategories: ['Debt', 'Liquid', 'Conservative Hybrid']
    }
  ]);

  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRisk, setFilterRisk] = useState<string>('All');

  const filteredClients = clients.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         client.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRisk = filterRisk === 'All' || client.riskProfile === filterRisk;
    return matchesSearch && matchesRisk;
  });

  const totalAUM = clients.reduce((sum, client) => sum + client.totalAUM, 0);
  const totalMonthlyAUM = clients.reduce((sum, client) => sum + client.monthlyAUM, 0);
  const totalActiveSIPs = clients.reduce((sum, client) => sum + client.activeSIPs, 0);

  const getRiskBadgeClass = (risk: string) => {
    switch (risk) {
      case 'Conservative':
        return 'status-success';
      case 'Moderate':
        return 'status-warning';
      case 'Aggressive':
        return 'status-danger';
      default:
        return 'status-success';
    }
  };

  const getKycBadgeClass = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'status-success';
      case 'In Progress':
        return 'status-warning';
      case 'Pending':
        return 'status-danger';
      default:
        return 'status-success';
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">
          <i className="fas fa-users text-primary me-2"></i>
          Client Management
        </h1>
        <div className="btn-group">
          <button className="btn btn-primary-modern">
            <i className="fas fa-user-plus me-2"></i>Add Client
          </button>
          <button className="btn btn-outline-primary">
            <i className="fas fa-download me-2"></i>Export
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">{clients.length}</div>
            <div className="metric-label">Total Clients</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">₹{totalAUM.toLocaleString()}</div>
            <div className="metric-label">Total AUM</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">₹{totalMonthlyAUM.toLocaleString()}</div>
            <div className="metric-label">Monthly SIP AUM</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">{totalActiveSIPs}</div>
            <div className="metric-label">Active SIPs</div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="input-group">
            <span className="input-group-text">
              <i className="fas fa-search"></i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search clients by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="col-md-3">
          <select
            className="form-select"
            value={filterRisk}
            onChange={(e) => setFilterRisk(e.target.value)}
          >
            <option value="All">All Risk Profiles</option>
            <option value="Conservative">Conservative</option>
            <option value="Moderate">Moderate</option>
            <option value="Aggressive">Aggressive</option>
          </select>
        </div>
        <div className="col-md-3">
          <button className="btn btn-outline-secondary w-100">
            <i className="fas fa-filter me-2"></i>Advanced Filters
          </button>
        </div>
      </div>

      {/* Client Table */}
      <div className="enhanced-card">
        <div className="table-responsive">
          <table className="table modern-table mb-0">
            <thead>
              <tr>
                <th>Client Details</th>
                <th>AUM</th>
                <th>Monthly SIP</th>
                <th>Risk Profile</th>
                <th>Funds/SIPs</th>
                <th>KYC Status</th>
                <th>Last Activity</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.map((client) => (
                <tr key={client.id}>
                  <td>
                    <div>
                      <div className="fw-bold">{client.name}</div>
                      <div className="text-muted small">{client.email}</div>
                      <div className="text-muted small">{client.phone}</div>
                    </div>
                  </td>
                  <td>
                    <div className="fw-bold">₹{client.totalAUM.toLocaleString()}</div>
                    <div className="text-muted small">Since {new Date(client.joinDate).toLocaleDateString()}</div>
                  </td>
                  <td>
                    <div className="fw-bold text-success">₹{client.monthlyAUM.toLocaleString()}</div>
                    <div className="text-muted small">{client.activeSIPs} Active SIPs</div>
                  </td>
                  <td>
                    <span className={`status-badge ${getRiskBadgeClass(client.riskProfile)}`}>
                      {client.riskProfile}
                    </span>
                  </td>
                  <td>
                    <div className="text-center">
                      <div className="fw-bold">{client.totalFunds}</div>
                      <div className="text-muted small">Funds</div>
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge ${getKycBadgeClass(client.kycStatus)}`}>
                      {client.kycStatus}
                    </span>
                  </td>
                  <td>
                    <div className="text-muted small">
                      {new Date(client.lastActivity).toLocaleDateString()}
                    </div>
                  </td>
                  <td>
                    <div className="btn-group btn-group-sm">
                      <button 
                        className="btn btn-outline-primary"
                        onClick={() => setSelectedClient(client)}
                      >
                        <i className="fas fa-eye"></i>
                      </button>
                      <button className="btn btn-outline-success">
                        <i className="fas fa-phone"></i>
                      </button>
                      <button className="btn btn-outline-info">
                        <i className="fas fa-envelope"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Client Detail Modal */}
      {selectedClient && (
        <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <i className="fas fa-user text-primary me-2"></i>
                  {selectedClient.name} - Portfolio Details
                </h5>
                <button 
                  type="button" 
                  className="btn-close"
                  onClick={() => setSelectedClient(null)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row mb-4">
                  <div className="col-md-6">
                    <h6>Client Information</h6>
                    <p><strong>Email:</strong> {selectedClient.email}</p>
                    <p><strong>Phone:</strong> {selectedClient.phone}</p>
                    <p><strong>Join Date:</strong> {new Date(selectedClient.joinDate).toLocaleDateString()}</p>
                    <p><strong>Risk Profile:</strong> 
                      <span className={`status-badge ms-2 ${getRiskBadgeClass(selectedClient.riskProfile)}`}>
                        {selectedClient.riskProfile}
                      </span>
                    </p>
                  </div>
                  <div className="col-md-6">
                    <h6>Investment Summary</h6>
                    <p><strong>Total AUM:</strong> ₹{selectedClient.totalAUM.toLocaleString()}</p>
                    <p><strong>Monthly SIP:</strong> ₹{selectedClient.monthlyAUM.toLocaleString()}</p>
                    <p><strong>Active SIPs:</strong> {selectedClient.activeSIPs}</p>
                    <p><strong>Total Funds:</strong> {selectedClient.totalFunds}</p>
                  </div>
                </div>
                
                <h6>Preferred Fund Categories</h6>
                <div className="mb-3">
                  {selectedClient.preferredCategories.map((category, index) => (
                    <span key={index} className="badge bg-primary me-2 mb-2">
                      {category}
                    </span>
                  ))}
                </div>

                <div className="row">
                  <div className="col-md-6">
                    <button className="btn btn-primary-modern w-100 mb-2">
                      <i className="fas fa-plus me-2"></i>Recommend Funds
                    </button>
                  </div>
                  <div className="col-md-6">
                    <button className="btn btn-outline-success w-100 mb-2">
                      <i className="fas fa-calendar-alt me-2"></i>Schedule Review
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="row mt-4">
        <div className="col-md-4">
          <div className="enhanced-card p-4 text-center">
            <i className="fas fa-chart-line fa-3x text-primary mb-3"></i>
            <h6>Portfolio Analysis</h6>
            <p className="text-muted">Analyze client portfolios and performance</p>
            <button className="btn btn-outline-primary">View Analysis</button>
          </div>
        </div>
        <div className="col-md-4">
          <div className="enhanced-card p-4 text-center">
            <i className="fas fa-bullhorn fa-3x text-success mb-3"></i>
            <h6>Send Updates</h6>
            <p className="text-muted">Send market updates and recommendations</p>
            <button className="btn btn-outline-success">Send Updates</button>
          </div>
        </div>
        <div className="col-md-4">
          <div className="enhanced-card p-4 text-center">
            <i className="fas fa-file-alt fa-3x text-info mb-3"></i>
            <h6>Generate Reports</h6>
            <p className="text-muted">Create detailed client reports</p>
            <button className="btn btn-outline-info">Generate</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClientManagementPage;