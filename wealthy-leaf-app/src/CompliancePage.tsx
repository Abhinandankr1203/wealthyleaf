import React, { useState, useEffect } from 'react';

interface ComplianceItem {
  id: string;
  title: string;
  category: 'SEBI' | 'AMFI' | 'KYC' | 'AML' | 'Internal';
  status: 'compliant' | 'non-compliant' | 'pending' | 'review';
  priority: 'low' | 'medium' | 'high' | 'critical';
  dueDate: string;
  lastReview: string;
  description: string;
  assignedTo: string;
}

interface ComplianceStats {
  totalItems: number;
  compliant: number;
  pending: number;
  overdue: number;
  complianceScore: number;
}

const CompliancePage: React.FC = () => {
  const [complianceItems, setComplianceItems] = useState<ComplianceItem[]>([]);
  const [stats, setStats] = useState<ComplianceStats>({
    totalItems: 0,
    compliant: 0,
    pending: 0,
    overdue: 0,
    complianceScore: 0
  });
  const [selectedItem, setSelectedItem] = useState<ComplianceItem | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'sebi' | 'amfi' | 'kyc'>('overview');
  const [filters, setFilters] = useState({
    category: 'all',
    status: 'all',
    priority: 'all',
    searchTerm: ''
  });

  useEffect(() => {
    // Load demo compliance data
    const demoItems: ComplianceItem[] = [
      {
        id: '1',
        title: 'SEBI RIA Registration Renewal',
        category: 'SEBI',
        status: 'compliant',
        priority: 'high',
        dueDate: '2024-06-30',
        lastReview: '2024-03-15',
        description: 'Annual renewal of SEBI Registered Investment Advisor license',
        assignedTo: 'Compliance Team'
      },
      {
        id: '2',
        title: 'Client KYC Documentation Update',
        category: 'KYC',
        status: 'pending',
        priority: 'medium',
        dueDate: '2024-04-15',
        lastReview: '2024-03-10',
        description: 'Quarterly review and update of client KYC documents',
        assignedTo: 'Operations Team'
      },
      {
        id: '3',
        title: 'AMFI Code of Conduct Training',
        category: 'AMFI',
        status: 'compliant',
        priority: 'medium',
        dueDate: '2024-12-31',
        lastReview: '2024-02-20',
        description: 'Annual mandatory training for all investment advisors',
        assignedTo: 'HR Department'
      },
      {
        id: '4',
        title: 'AML Transaction Monitoring',
        category: 'AML',
        status: 'review',
        priority: 'high',
        dueDate: '2024-03-31',
        lastReview: '2024-03-18',
        description: 'Monthly review of suspicious transaction reports',
        assignedTo: 'Risk Team'
      },
      {
        id: '5',
        title: 'Client Suitability Assessment',
        category: 'SEBI',
        status: 'pending',
        priority: 'critical',
        dueDate: '2024-03-25',
        lastReview: '2024-03-01',
        description: 'Quarterly assessment of investment suitability for all clients',
        assignedTo: 'Advisory Team'
      },
      {
        id: '6',
        title: 'Data Privacy Compliance Audit',
        category: 'Internal',
        status: 'non-compliant',
        priority: 'high',
        dueDate: '2024-03-20',
        lastReview: '2024-02-28',
        description: 'Annual data privacy and security compliance audit',
        assignedTo: 'IT Security'
      },
      {
        id: '7',
        title: 'FATCA/CRS Reporting',
        category: 'SEBI',
        status: 'compliant',
        priority: 'medium',
        dueDate: '2024-05-31',
        lastReview: '2024-03-12',
        description: 'Foreign Account Tax Compliance Act reporting requirements',
        assignedTo: 'Finance Team'
      },
      {
        id: '8',
        title: 'Broker License Verification',
        category: 'AMFI',
        status: 'pending',
        priority: 'medium',
        dueDate: '2024-04-30',
        lastReview: '2024-03-05',
        description: 'Verification of all broker licenses and certifications',
        assignedTo: 'Compliance Team'
      }
    ];

    setComplianceItems(demoItems);

    // Calculate stats
    const compliant = demoItems.filter(item => item.status === 'compliant').length;
    const pending = demoItems.filter(item => item.status === 'pending').length;
    const overdue = demoItems.filter(item => 
      new Date(item.dueDate) < new Date() && item.status !== 'compliant'
    ).length;
    const complianceScore = (compliant / demoItems.length) * 100;

    setStats({
      totalItems: demoItems.length,
      compliant,
      pending,
      overdue,
      complianceScore
    });
  }, []);

  const getFilteredItems = () => {
    let filtered = complianceItems;

    if (activeTab !== 'overview') {
      const categoryMap = {
        'sebi': 'SEBI',
        'amfi': 'AMFI',
        'kyc': 'KYC'
      };
      filtered = filtered.filter(item => item.category === categoryMap[activeTab as keyof typeof categoryMap]);
    }

    return filtered.filter(item => {
      const matchesCategory = filters.category === 'all' || item.category === filters.category;
      const matchesStatus = filters.status === 'all' || item.status === filters.status;
      const matchesPriority = filters.priority === 'all' || item.priority === filters.priority;
      const matchesSearch = item.title.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(filters.searchTerm.toLowerCase());
      
      return matchesCategory && matchesStatus && matchesPriority && matchesSearch;
    });
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'compliant': return 'bg-success';
      case 'pending': return 'bg-warning';
      case 'non-compliant': return 'bg-danger';
      case 'review': return 'bg-info';
      default: return 'bg-secondary';
    }
  };

  const getPriorityBadgeClass = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-danger';
      case 'high': return 'bg-warning';
      case 'medium': return 'bg-info';
      case 'low': return 'bg-success';
      default: return 'bg-secondary';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'SEBI': return 'fas fa-university';
      case 'AMFI': return 'fas fa-certificate';
      case 'KYC': return 'fas fa-id-card';
      case 'AML': return 'fas fa-shield-alt';
      case 'Internal': return 'fas fa-cog';
      default: return 'fas fa-file-alt';
    }
  };

  const updateComplianceStatus = (itemId: string, newStatus: ComplianceItem['status']) => {
    setComplianceItems(items => 
      items.map(item => 
        item.id === itemId ? { ...item, status: newStatus, lastReview: new Date().toISOString().split('T')[0] } : item
      )
    );
  };

  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">
          <i className="fas fa-shield-alt text-primary me-2"></i>
          Compliance Management Center
        </h1>
        <div className="btn-group">
          <button className="btn btn-outline-primary">
            <i className="fas fa-download me-2"></i>Export Report
          </button>
          <button className="btn btn-outline-success">
            <i className="fas fa-plus me-2"></i>Add Compliance Item
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card bg-gradient-primary text-white">
            <div className="card-body text-center">
              <h3>{stats.totalItems}</h3>
              <p className="mb-0">Total Items</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-gradient-success text-white">
            <div className="card-body text-center">
              <h3>{stats.compliant}</h3>
              <p className="mb-0">Compliant</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-gradient-warning text-white">
            <div className="card-body text-center">
              <h3>{stats.pending}</h3>
              <p className="mb-0">Pending</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-gradient-info text-white">
            <div className="card-body text-center">
              <h3>{stats.complianceScore.toFixed(0)}%</h3>
              <p className="mb-0">Compliance Score</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <i className="fas fa-chart-pie me-2"></i>Overview
          </button>
        </li>
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'sebi' ? 'active' : ''}`}
            onClick={() => setActiveTab('sebi')}
          >
            <i className="fas fa-university me-2"></i>SEBI
          </button>
        </li>
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'amfi' ? 'active' : ''}`}
            onClick={() => setActiveTab('amfi')}
          >
            <i className="fas fa-certificate me-2"></i>AMFI
          </button>
        </li>
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'kyc' ? 'active' : ''}`}
            onClick={() => setActiveTab('kyc')}
          >
            <i className="fas fa-id-card me-2"></i>KYC/AML
          </button>
        </li>
      </ul>

      {/* Filters */}
      <div className="row mb-4">
        <div className="col-md-2">
          <select 
            className="form-select"
            value={filters.status}
            onChange={(e) => setFilters({...filters, status: e.target.value})}
          >
            <option value="all">All Status</option>
            <option value="compliant">Compliant</option>
            <option value="pending">Pending</option>
            <option value="non-compliant">Non-Compliant</option>
            <option value="review">Under Review</option>
          </select>
        </div>
        <div className="col-md-2">
          <select 
            className="form-select"
            value={filters.priority}
            onChange={(e) => setFilters({...filters, priority: e.target.value})}
          >
            <option value="all">All Priority</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
        <div className="col-md-2">
          <select 
            className="form-select"
            value={filters.category}
            onChange={(e) => setFilters({...filters, category: e.target.value})}
          >
            <option value="all">All Categories</option>
            <option value="SEBI">SEBI</option>
            <option value="AMFI">AMFI</option>
            <option value="KYC">KYC</option>
            <option value="AML">AML</option>
            <option value="Internal">Internal</option>
          </select>
        </div>
        <div className="col-md-6">
          <input 
            type="text"
            className="form-control"
            placeholder="Search compliance items..."
            value={filters.searchTerm}
            onChange={(e) => setFilters({...filters, searchTerm: e.target.value})}
          />
        </div>
      </div>

      {/* Compliance Items */}
      <div className="row">
        <div className="col-md-8">
          <div className="card">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover mb-0 compliance-table" style={{ minWidth: '900px' }}>
                  <thead className="table-light">
                    <tr>
                      <th style={{ width: '35%' }}>Compliance Item</th>
                      <th style={{ width: '15%' }}>Category</th>
                      <th style={{ width: '12%' }}>Status</th>
                      <th style={{ width: '12%' }}>Priority</th>
                      <th style={{ width: '13%' }}>Due Date</th>
                      <th style={{ width: '13%' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {getFilteredItems().map(item => (
                      <tr key={item.id} className={new Date(item.dueDate) < new Date() && item.status !== 'compliant' ? 'table-danger' : ''}>
                        <td>
                          <div className="d-flex align-items-center">
                            <i className={`${getCategoryIcon(item.category)} text-primary me-2 flex-shrink-0`}></i>
                            <div className="flex-grow-1 min-width-0">
                              <div className="fw-bold text-truncate" title={item.title}>
                                {item.title}
                              </div>
                              <small className="text-muted text-truncate d-block" title={`Assigned to: ${item.assignedTo}`}>
                                Assigned to: {item.assignedTo}
                              </small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="badge bg-light text-dark">{item.category}</span>
                        </td>
                        <td>
                          <span className={`badge ${getStatusBadgeClass(item.status)}`}>
                            {item.status.replace('-', ' ')}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${getPriorityBadgeClass(item.priority)}`}>
                            {item.priority}
                          </span>
                        </td>
                        <td>
                          <small>{item.dueDate}</small>
                          {new Date(item.dueDate) < new Date() && item.status !== 'compliant' && (
                            <div><small className="text-danger">Overdue</small></div>
                          )}
                        </td>
                        <td>
                          <div className="btn-group btn-group-sm">
                            <button 
                              className="btn btn-outline-primary"
                              onClick={() => setSelectedItem(item)}
                            >
                              <i className="fas fa-eye"></i>
                            </button>
                            <div className="dropdown">
                              <button className="btn btn-outline-secondary dropdown-toggle" data-bs-toggle="dropdown">
                                <i className="fas fa-cog"></i>
                              </button>
                              <ul className="dropdown-menu">
                                <li><button className="dropdown-item" onClick={() => updateComplianceStatus(item.id, 'compliant')}>Mark Compliant</button></li>
                                <li><button className="dropdown-item" onClick={() => updateComplianceStatus(item.id, 'pending')}>Mark Pending</button></li>
                                <li><button className="dropdown-item" onClick={() => updateComplianceStatus(item.id, 'review')}>Under Review</button></li>
                              </ul>
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          {selectedItem && (
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">Compliance Details</h6>
              </div>
              <div className="card-body">
                <h6>{selectedItem.title}</h6>
                <p className="text-muted small">{selectedItem.description}</p>
                
                <div className="mb-3">
                  <strong>Category:</strong> {selectedItem.category}<br/>
                  <strong>Assigned To:</strong> {selectedItem.assignedTo}<br/>
                  <strong>Due Date:</strong> {selectedItem.dueDate}<br/>
                  <strong>Last Review:</strong> {selectedItem.lastReview}
                </div>

                <div className="mb-3">
                  <strong>Current Status:</strong>
                  <div className="mt-1">
                    <span className={`badge ${getStatusBadgeClass(selectedItem.status)}`}>
                      {selectedItem.status.replace('-', ' ')}
                    </span>
                  </div>
                </div>

                <div className="mb-3">
                  <strong>Priority Level:</strong>
                  <div className="mt-1">
                    <span className={`badge ${getPriorityBadgeClass(selectedItem.priority)}`}>
                      {selectedItem.priority}
                    </span>
                  </div>
                </div>

                <div className="d-grid gap-2">
                  <button className="btn btn-success btn-sm">
                    <i className="fas fa-check me-2"></i>Mark Compliant
                  </button>
                  <button className="btn btn-warning btn-sm">
                    <i className="fas fa-clock me-2"></i>Request Extension
                  </button>
                  <button className="btn btn-info btn-sm">
                    <i className="fas fa-file-alt me-2"></i>View Documents
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompliancePage;