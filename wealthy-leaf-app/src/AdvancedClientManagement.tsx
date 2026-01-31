import React, { useState, useEffect } from 'react';

interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalAUM: number;
  monthlyCommission: number;
  riskProfile: 'conservative' | 'moderate' | 'aggressive';
  joinDate: string;
  lastActivity: string;
  status: 'active' | 'inactive' | 'prospect';
  goals: number;
  activeSIPs: number;
  portfolioValue: number;
  totalInvestment: number;
  unrealizedGains: number;
  kycStatus: 'pending' | 'verified' | 'rejected';
  segment: 'HNI' | 'retail' | 'mass';
  tags: string[];
}

interface ClientFilter {
  status: string;
  segment: string;
  riskProfile: string;
  kycStatus: string;
  searchTerm: string;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}

const AdvancedClientManagement: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [filteredClients, setFilteredClients] = useState<Client[]>([]);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [showClientModal, setShowClientModal] = useState(false);
  const [filters, setFilters] = useState<ClientFilter>({
    status: 'all',
    segment: 'all',
    riskProfile: 'all',
    kycStatus: 'all',
    searchTerm: '',
    sortBy: 'totalAUM',
    sortOrder: 'desc'
  });

  useEffect(() => {
    // Load demo client data
    const demoClients: Client[] = [
      {
        id: '1',
        name: 'Rajesh Kumar',
        email: 'rajesh.kumar@email.com',
        phone: '+91 98765 43210',
        totalAUM: 2500000,
        monthlyCommission: 3750,
        riskProfile: 'moderate',
        joinDate: '2023-01-15',
        lastActivity: '2024-02-10',
        status: 'active',
        goals: 3,
        activeSIPs: 5,
        portfolioValue: 2650000,
        totalInvestment: 2400000,
        unrealizedGains: 250000,
        kycStatus: 'verified',
        segment: 'HNI',
        tags: ['premium', 'long-term']
      },
      {
        id: '2',
        name: 'Priya Sharma',
        email: 'priya.sharma@email.com',
        phone: '+91 87654 32109',
        totalAUM: 850000,
        monthlyCommission: 1275,
        riskProfile: 'conservative',
        joinDate: '2023-03-20',
        lastActivity: '2024-02-08',
        status: 'active',
        goals: 2,
        activeSIPs: 3,
        portfolioValue: 890000,
        totalInvestment: 820000,
        unrealizedGains: 70000,
        kycStatus: 'verified',
        segment: 'retail',
        tags: ['tax-saver', 'systematic']
      },
      {
        id: '3',
        name: 'Amit Patel',
        email: 'amit.patel@email.com',
        phone: '+91 76543 21098',
        totalAUM: 450000,
        monthlyCommission: 675,
        riskProfile: 'aggressive',
        joinDate: '2023-06-10',
        lastActivity: '2024-01-25',
        status: 'inactive',
        goals: 1,
        activeSIPs: 2,
        portfolioValue: 465000,
        totalInvestment: 430000,
        unrealizedGains: 35000,
        kycStatus: 'verified',
        segment: 'retail',
        tags: ['growth-focused']
      },
      {
        id: '4',
        name: 'Sunita Gupta',
        email: 'sunita.gupta@email.com',
        phone: '+91 65432 10987',
        totalAUM: 0,
        monthlyCommission: 0,
        riskProfile: 'moderate',
        joinDate: '2024-01-15',
        lastActivity: '2024-02-05',
        status: 'prospect',
        goals: 0,
        activeSIPs: 0,
        portfolioValue: 150000,
        totalInvestment: 140000,
        unrealizedGains: 10000,
        kycStatus: 'pending',
        segment: 'mass',
        tags: ['new-lead']
      }
    ];
    setClients(demoClients);
    setFilteredClients(demoClients);
  }, []);

  useEffect(() => {
    let filtered = clients;

    // Apply filters
    if (filters.status !== 'all') {
      filtered = filtered.filter(client => client.status === filters.status);
    }
    if (filters.segment !== 'all') {
      filtered = filtered.filter(client => client.segment === filters.segment);
    }
    if (filters.riskProfile !== 'all') {
      filtered = filtered.filter(client => client.riskProfile === filters.riskProfile);
    }
    if (filters.kycStatus !== 'all') {
      filtered = filtered.filter(client => client.kycStatus === filters.kycStatus);
    }
    if (filters.searchTerm) {
      filtered = filtered.filter(client =>
        client.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        client.email.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        client.phone.includes(filters.searchTerm)
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      const aValue = a[filters.sortBy as keyof Client];
      const bValue = b[filters.sortBy as keyof Client];
      
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return filters.sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
      }
      
      const aStr = String(aValue).toLowerCase();
      const bStr = String(bValue).toLowerCase();
      
      if (filters.sortOrder === 'asc') {
        return aStr.localeCompare(bStr);
      } else {
        return bStr.localeCompare(aStr);
      }
    });

    setFilteredClients(filtered);
  }, [clients, filters]);

  const getStatusBadge = (status: string) => {
    const badges = {
      active: 'bg-success',
      inactive: 'bg-warning',
      prospect: 'bg-info'
    };
    return badges[status as keyof typeof badges] || 'bg-secondary';
  };

  const getSegmentBadge = (segment: string) => {
    const badges = {
      HNI: 'bg-primary',
      retail: 'bg-success',
      mass: 'bg-secondary'
    };
    return badges[segment as keyof typeof badges] || 'bg-secondary';
  };

  const getKYCBadge = (status: string) => {
    const badges = {
      verified: 'bg-success',
      pending: 'bg-warning',
      rejected: 'bg-danger'
    };
    return badges[status as keyof typeof badges] || 'bg-secondary';
  };

  const getTotalMetrics = () => {
    return {
      totalClients: filteredClients.length,
      totalAUM: filteredClients.reduce((sum, client) => sum + client.totalAUM, 0),
      totalCommission: filteredClients.reduce((sum, client) => sum + client.monthlyCommission, 0),
      activeClients: filteredClients.filter(c => c.status === 'active').length
    };
  };

  const metrics = getTotalMetrics();

  return (
    <div className="advanced-client-management">
      <div className="container-fluid p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">Advanced Client Management</h2>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-primary">
              <i className="fas fa-download me-2"></i>Export
            </button>
            <button className="btn btn-primary">
              <i className="fas fa-plus me-2"></i>Add Client
            </button>
          </div>
        </div>

        {/* Metrics Overview */}
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="metric-card">
              <div className="metric-value text-primary">{metrics.totalClients}</div>
              <div className="metric-label">Total Clients</div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="metric-card">
              <div className="metric-value text-success">₹{(metrics.totalAUM / 100000).toFixed(1)}L</div>
              <div className="metric-label">Total AUM</div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="metric-card">
              <div className="metric-value text-warning">₹{metrics.totalCommission.toLocaleString()}</div>
              <div className="metric-label">Monthly Commission</div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="metric-card">
              <div className="metric-value text-info">{metrics.activeClients}</div>
              <div className="metric-label">Active Clients</div>
            </div>
          </div>
        </div>

        {/* Advanced Filters */}
        <div className="card mb-4">
          <div className="card-header">
            <h5>Advanced Filters & Search</h5>
          </div>
          <div className="card-body">
            <div className="row">
              <div className="col-md-3">
                <label className="form-label">Search</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Name, email, or phone..."
                  value={filters.searchTerm}
                  onChange={(e) => setFilters({...filters, searchTerm: e.target.value})}
                />
              </div>
              <div className="col-md-2">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={filters.status}
                  onChange={(e) => setFilters({...filters, status: e.target.value})}
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="prospect">Prospect</option>
                </select>
              </div>
              <div className="col-md-2">
                <label className="form-label">Segment</label>
                <select
                  className="form-select"
                  value={filters.segment}
                  onChange={(e) => setFilters({...filters, segment: e.target.value})}
                >
                  <option value="all">All Segments</option>
                  <option value="HNI">HNI</option>
                  <option value="retail">Retail</option>
                  <option value="mass">Mass</option>
                </select>
              </div>
              <div className="col-md-2">
                <label className="form-label">Risk Profile</label>
                <select
                  className="form-select"
                  value={filters.riskProfile}
                  onChange={(e) => setFilters({...filters, riskProfile: e.target.value})}
                >
                  <option value="all">All Profiles</option>
                  <option value="conservative">Conservative</option>
                  <option value="moderate">Moderate</option>
                  <option value="aggressive">Aggressive</option>
                </select>
              </div>
              <div className="col-md-3">
                <label className="form-label">Sort By</label>
                <div className="d-flex">
                  <select
                    className="form-select me-2"
                    value={filters.sortBy}
                    onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
                  >
                    <option value="totalAUM">AUM</option>
                    <option value="name">Name</option>
                    <option value="joinDate">Join Date</option>
                    <option value="monthlyCommission">Commission</option>
                  </select>
                  <button
                    className="btn btn-outline-secondary"
                    onClick={() => setFilters({...filters, sortOrder: filters.sortOrder === 'asc' ? 'desc' : 'asc'})}
                  >
                    <i className={`fas fa-sort-${filters.sortOrder === 'asc' ? 'up' : 'down'}`}></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Client Table */}
        <div className="card">
          <div className="card-header">
            <h5>Client Portfolio ({filteredClients.length} clients)</h5>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0" style={{ minWidth: '1100px' }}>
                <thead className="table-light">
                  <tr>
                    <th style={{ width: '25%' }}>Client Details</th>
                    <th style={{ width: '18%' }}>AUM & Commission</th>
                    <th style={{ width: '20%' }}>Portfolio Performance</th>
                    <th style={{ width: '15%' }}>Status & Segment</th>
                    <th style={{ width: '12%' }}>Activity</th>
                    <th style={{ width: '10%' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredClients.map(client => (
                    <tr key={client.id}>
                      <td>
                        <div>
                          <div className="fw-bold">{client.name}</div>
                          <div className="small text-muted">{client.email}</div>
                          <div className="small text-muted">{client.phone}</div>
                          <div className="mt-1">
                            {client.tags.map(tag => (
                              <span key={tag} className="badge bg-light text-dark me-1">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="fw-bold text-success">₹{(client.totalAUM / 100000).toFixed(1)}L</div>
                        <div className="small text-muted">AUM</div>
                        <div className="fw-bold text-primary">₹{client.monthlyCommission.toLocaleString()}</div>
                        <div className="small text-muted">Monthly Commission</div>
                      </td>
                      <td>
                        <div className="fw-bold">₹{(client.portfolioValue / 100000).toFixed(1)}L</div>
                        <div className="small text-muted">Current Value</div>
                        <div className={`fw-bold ${client.unrealizedGains >= 0 ? 'text-success' : 'text-danger'}`}>
                          {client.unrealizedGains >= 0 ? '+' : ''}₹{(client.unrealizedGains / 1000).toFixed(0)}K
                        </div>
                        <div className="small text-muted">
                          ({((client.unrealizedGains / client.totalInvestment) * 100).toFixed(1)}%)
                        </div>
                      </td>
                      <td>
                        <div className="mb-1">
                          <span className={`badge ${getStatusBadge(client.status)}`}>
                            {client.status.charAt(0).toUpperCase() + client.status.slice(1)}
                          </span>
                        </div>
                        <div className="mb-1">
                          <span className={`badge ${getSegmentBadge(client.segment)}`}>
                            {client.segment}
                          </span>
                        </div>
                        <div>
                          <span className={`badge ${getKYCBadge(client.kycStatus)}`}>
                            KYC: {client.kycStatus}
                          </span>
                        </div>
                      </td>
                      <td>
                        <div className="small">
                          <div><strong>Goals:</strong> {client.goals}</div>
                          <div><strong>SIPs:</strong> {client.activeSIPs}</div>
                          <div><strong>Joined:</strong> {new Date(client.joinDate).toLocaleDateString()}</div>
                          <div><strong>Last Active:</strong> {new Date(client.lastActivity).toLocaleDateString()}</div>
                        </div>
                      </td>
                      <td>
                        <div className="d-flex flex-column gap-1">
                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => {
                              setSelectedClient(client);
                              setShowClientModal(true);
                            }}
                          >
                            <i className="fas fa-eye me-1"></i>View
                          </button>
                          <button className="btn btn-sm btn-outline-success">
                            <i className="fas fa-phone me-1"></i>Call
                          </button>
                          <button className="btn btn-sm btn-outline-info">
                            <i className="fas fa-envelope me-1"></i>Email
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Client Detail Modal */}
        {selectedClient && showClientModal && (
          <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-xl">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">
                    <i className="fas fa-user me-2"></i>
                    {selectedClient.name} - 360° Client View
                  </h5>
                  <button
                    className="btn-close"
                    onClick={() => setShowClientModal(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-4">
                      <h6>Client Information</h6>
                      <table className="table table-sm">
                        <tbody>
                          <tr><td><strong>Email:</strong></td><td>{selectedClient.email}</td></tr>
                          <tr><td><strong>Phone:</strong></td><td>{selectedClient.phone}</td></tr>
                          <tr><td><strong>Risk Profile:</strong></td><td>
                            <span className={`badge ${
                              selectedClient.riskProfile === 'conservative' ? 'bg-success' :
                              selectedClient.riskProfile === 'moderate' ? 'bg-warning' : 'bg-danger'
                            }`}>
                              {selectedClient.riskProfile.charAt(0).toUpperCase() + selectedClient.riskProfile.slice(1)}
                            </span>
                          </td></tr>
                          <tr><td><strong>Segment:</strong></td><td>
                            <span className={`badge ${getSegmentBadge(selectedClient.segment)}`}>
                              {selectedClient.segment}
                            </span>
                          </td></tr>
                          <tr><td><strong>Join Date:</strong></td><td>{new Date(selectedClient.joinDate).toLocaleDateString()}</td></tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="col-md-4">
                      <h6>Portfolio Summary</h6>
                      <div className="metric-card mb-3">
                        <div className="metric-value text-success">₹{(selectedClient.totalAUM / 100000).toFixed(1)}L</div>
                        <div className="metric-label">Total AUM</div>
                      </div>
                      <div className="metric-card mb-3">
                        <div className="metric-value text-primary">₹{(selectedClient.portfolioValue / 100000).toFixed(1)}L</div>
                        <div className="metric-label">Current Value</div>
                      </div>
                      <div className="metric-card">
                        <div className={`metric-value ${selectedClient.unrealizedGains >= 0 ? 'text-success' : 'text-danger'}`}>
                          {selectedClient.unrealizedGains >= 0 ? '+' : ''}₹{(selectedClient.unrealizedGains / 1000).toFixed(0)}K
                        </div>
                        <div className="metric-label">Unrealized Gains</div>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <h6>Activity & Goals</h6>
                      <div className="d-flex justify-content-between mb-2">
                        <span>Active Goals:</span>
                        <span className="fw-bold">{selectedClient.goals}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-2">
                        <span>Active SIPs:</span>
                        <span className="fw-bold">{selectedClient.activeSIPs}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-2">
                        <span>Monthly Commission:</span>
                        <span className="fw-bold text-primary">₹{selectedClient.monthlyCommission.toLocaleString()}</span>
                      </div>
                      <div className="d-flex justify-content-between mb-2">
                        <span>Last Activity:</span>
                        <span>{new Date(selectedClient.lastActivity).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button className="btn btn-outline-primary">
                    <i className="fas fa-chart-line me-2"></i>View Portfolio
                  </button>
                  <button className="btn btn-outline-success">
                    <i className="fas fa-phone me-2"></i>Schedule Call
                  </button>
                  <button className="btn btn-primary">
                    <i className="fas fa-plus me-2"></i>New Investment
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdvancedClientManagement;