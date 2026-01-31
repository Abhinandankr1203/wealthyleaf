import React, { useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'investor' | 'broker' | 'sub_broker' | 'rm' | 'admin';
  status: 'active' | 'inactive' | 'suspended' | 'pending_verification';
  joinDate: string;
  lastLogin: string;
  kycStatus: 'pending' | 'verified' | 'rejected';
  aum: number;
  totalClients?: number;
  commission?: number;
  permissions: string[];
  location: string;
  segment: 'retail' | 'hni' | 'corporate';
}

interface UserStats {
  totalUsers: number;
  activeUsers: number;
  newUsersThisMonth: number;
  pendingVerifications: number;
  totalAUM: number;
  totalBrokers: number;
}

const AdminAdvancedUserManagement: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [userStats, setUserStats] = useState<UserStats | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showUserModal, setShowUserModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'brokers' | 'analytics'>('overview');
  const [filters, setFilters] = useState({
    role: 'all',
    status: 'all',
    kycStatus: 'all',
    segment: 'all',
    searchTerm: ''
  });

  useEffect(() => {
    // Load demo user data
    const demoUsers: User[] = [
      {
        id: '1',
        name: 'Rajesh Kumar',
        email: 'rajesh.kumar@email.com',
        phone: '+91 98765 43210',
        role: 'investor',
        status: 'active',
        joinDate: '2023-01-15',
        lastLogin: '2024-02-10',
        kycStatus: 'verified',
        aum: 2500000,
        permissions: ['portfolio_view', 'invest', 'redeem'],
        location: 'Mumbai',
        segment: 'hni'
      },
      {
        id: '2',
        name: 'Priya Sharma',
        email: 'priya.sharma@email.com',
        phone: '+91 87654 32109',
        role: 'investor',
        status: 'active',
        joinDate: '2023-03-20',
        lastLogin: '2024-02-08',
        kycStatus: 'verified',
        aum: 850000,
        permissions: ['portfolio_view', 'invest', 'redeem'],
        location: 'Delhi',
        segment: 'retail'
      },
      {
        id: '3',
        name: 'Amit Patel',
        email: 'amit.patel@broker.com',
        phone: '+91 76543 21098',
        role: 'broker',
        status: 'active',
        joinDate: '2022-06-10',
        lastLogin: '2024-02-09',
        kycStatus: 'verified',
        aum: 52000000,
        totalClients: 25,
        commission: 125000,
        permissions: ['client_management', 'portfolio_analytics', 'reporting'],
        location: 'Bangalore',
        segment: 'corporate'
      },
      {
        id: '4',
        name: 'Sunita Gupta',
        email: 'sunita.gupta@email.com',
        phone: '+91 65432 10987',
        role: 'investor',
        status: 'pending_verification',
        joinDate: '2024-01-15',
        lastLogin: '2024-02-05',
        kycStatus: 'pending',
        aum: 0,
        permissions: ['portfolio_view'],
        location: 'Chennai',
        segment: 'retail'
      },
      {
        id: '5',
        name: 'Vikram Singh',
        email: 'vikram.singh@rm.com',
        phone: '+91 54321 09876',
        role: 'rm',
        status: 'active',
        joinDate: '2022-08-20',
        lastLogin: '2024-02-10',
        kycStatus: 'verified',
        aum: 125000000,
        totalClients: 45,
        commission: 285000,
        permissions: ['client_management', 'portfolio_analytics', 'reporting', 'compliance'],
        location: 'Mumbai',
        segment: 'corporate'
      }
    ];

    const stats: UserStats = {
      totalUsers: demoUsers.length,
      activeUsers: demoUsers.filter(u => u.status === 'active').length,
      newUsersThisMonth: demoUsers.filter(u => new Date(u.joinDate) > new Date('2024-01-01')).length,
      pendingVerifications: demoUsers.filter(u => u.kycStatus === 'pending').length,
      totalAUM: demoUsers.reduce((sum, u) => sum + u.aum, 0),
      totalBrokers: demoUsers.filter(u => ['broker', 'rm'].includes(u.role)).length
    };

    setUsers(demoUsers);
    setFilteredUsers(demoUsers);
    setUserStats(stats);
  }, []);

  useEffect(() => {
    let filtered = users;

    if (filters.role !== 'all') {
      filtered = filtered.filter(user => user.role === filters.role);
    }
    if (filters.status !== 'all') {
      filtered = filtered.filter(user => user.status === filters.status);
    }
    if (filters.kycStatus !== 'all') {
      filtered = filtered.filter(user => user.kycStatus === filters.kycStatus);
    }
    if (filters.segment !== 'all') {
      filtered = filtered.filter(user => user.segment === filters.segment);
    }
    if (filters.searchTerm) {
      filtered = filtered.filter(user =>
        user.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(filters.searchTerm.toLowerCase())
      );
    }

    setFilteredUsers(filtered);
  }, [filters, users]);

  const getStatusBadge = (status: string) => {
    const badges = {
      active: 'bg-success',
      inactive: 'bg-secondary',
      suspended: 'bg-danger',
      pending_verification: 'bg-warning'
    };
    return badges[status as keyof typeof badges] || 'bg-secondary';
  };

  const getRoleBadge = (role: string) => {
    const badges = {
      investor: 'bg-primary',
      broker: 'bg-success',
      sub_broker: 'bg-info',
      rm: 'bg-warning',
      admin: 'bg-danger'
    };
    return badges[role as keyof typeof badges] || 'bg-secondary';
  };

  const getKYCBadge = (status: string) => {
    const badges = {
      verified: 'bg-success',
      pending: 'bg-warning',
      rejected: 'bg-danger'
    };
    return badges[status as keyof typeof badges] || 'bg-secondary';
  };

  const renderOverview = () => (
    <div className="row">
      {/* Stats Cards */}
      <div className="col-md-2 mb-4">
        <div className="card bg-primary text-white">
          <div className="card-body text-center">
            <h6>Total Users</h6>
            <h4>{userStats?.totalUsers}</h4>
            <small>All platform users</small>
          </div>
        </div>
      </div>
      <div className="col-md-2 mb-4">
        <div className="card bg-success text-white">
          <div className="card-body text-center">
            <h6>Active Users</h6>
            <h4>{userStats?.activeUsers}</h4>
            <small>Currently active</small>
          </div>
        </div>
      </div>
      <div className="col-md-2 mb-4">
        <div className="card bg-info text-white">
          <div className="card-body text-center">
            <h6>New This Month</h6>
            <h4>{userStats?.newUsersThisMonth}</h4>
            <small>Recent signups</small>
          </div>
        </div>
      </div>
      <div className="col-md-2 mb-4">
        <div className="card bg-warning text-white">
          <div className="card-body text-center">
            <h6>Pending KYC</h6>
            <h4>{userStats?.pendingVerifications}</h4>
            <small>Need verification</small>
          </div>
        </div>
      </div>
      <div className="col-md-2 mb-4">
        <div className="card bg-gradient-info text-white">
          <div className="card-body text-center">
            <h6>Total AUM</h6>
            <h4>₹{((userStats?.totalAUM || 0) / 10000000).toFixed(0)}Cr</h4>
            <small>Platform AUM</small>
          </div>
        </div>
      </div>
      <div className="col-md-2 mb-4">
        <div className="card bg-gradient-primary text-white">
          <div className="card-body text-center">
            <h6>Brokers</h6>
            <h4>{userStats?.totalBrokers}</h4>
            <small>Active brokers</small>
          </div>
        </div>
      </div>

      {/* User Distribution */}
      <div className="col-md-6 mb-4">
        <div className="card">
          <div className="card-header">
            <h6>User Distribution by Role</h6>
          </div>
          <div className="card-body">
            <div className="row">
              {['investor', 'broker', 'rm', 'admin'].map(role => {
                const count = users.filter(u => u.role === role).length;
                const percentage = (count / users.length) * 100;
                return (
                  <div key={role} className="col-6 mb-3">
                    <div className="d-flex justify-content-between mb-1">
                      <span className="text-capitalize">{role.replace('_', ' ')}</span>
                      <span className="fw-bold">{count}</span>
                    </div>
                    <div className="progress">
                      <div 
                        className={`progress-bar ${getRoleBadge(role).replace('bg-', 'bg-')}`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="col-md-6 mb-4">
        <div className="card">
          <div className="card-header">
            <h6>Recent User Activity</h6>
          </div>
          <div className="card-body">
            {users.slice(0, 5).map(user => (
              <div key={user.id} className="d-flex justify-content-between align-items-center mb-2">
                <div>
                  <div className="fw-bold">{user.name}</div>
                  <small className="text-muted">Last login: {new Date(user.lastLogin).toLocaleDateString()}</small>
                </div>
                <span className={`badge ${getStatusBadge(user.status)}`}>
                  {user.status.replace('_', ' ')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderUserManagement = () => (
    <div className="row">
      {/* Filters */}
      <div className="col-12 mb-4">
        <div className="card">
          <div className="card-body">
            <div className="row">
              <div className="col-md-2">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search users..."
                  value={filters.searchTerm}
                  onChange={(e) => setFilters({...filters, searchTerm: e.target.value})}
                />
              </div>
              <div className="col-md-2">
                <select
                  className="form-select"
                  value={filters.role}
                  onChange={(e) => setFilters({...filters, role: e.target.value})}
                >
                  <option value="all">All Roles</option>
                  <option value="investor">Investor</option>
                  <option value="broker">Broker</option>
                  <option value="rm">Relationship Manager</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="col-md-2">
                <select
                  className="form-select"
                  value={filters.status}
                  onChange={(e) => setFilters({...filters, status: e.target.value})}
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                  <option value="pending_verification">Pending</option>
                </select>
              </div>
              <div className="col-md-2">
                <select
                  className="form-select"
                  value={filters.kycStatus}
                  onChange={(e) => setFilters({...filters, kycStatus: e.target.value})}
                >
                  <option value="all">All KYC</option>
                  <option value="verified">Verified</option>
                  <option value="pending">Pending</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
              <div className="col-md-2">
                <select
                  className="form-select"
                  value={filters.segment}
                  onChange={(e) => setFilters({...filters, segment: e.target.value})}
                >
                  <option value="all">All Segments</option>
                  <option value="retail">Retail</option>
                  <option value="hni">HNI</option>
                  <option value="corporate">Corporate</option>
                </select>
              </div>
              <div className="col-md-2">
                <button className="btn btn-primary w-100">
                  <i className="fas fa-user-plus me-2"></i>Add User
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="col-12">
        <div className="card">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h6>User Management ({filteredUsers.length} users)</h6>
            <div className="d-flex gap-2">
              <button className="btn btn-outline-primary btn-sm">
                <i className="fas fa-download me-2"></i>Export
              </button>
              <button className="btn btn-outline-success btn-sm">
                <i className="fas fa-sync me-2"></i>Refresh
              </button>
            </div>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0" style={{ minWidth: '1200px' }}>
                <thead className="table-light">
                  <tr>
                    <th style={{ width: '25%' }}>User Details</th>
                    <th style={{ width: '18%' }}>Role & Status</th>
                    <th style={{ width: '12%' }}>KYC Status</th>
                    <th style={{ width: '15%' }}>AUM/Clients</th>
                    <th style={{ width: '15%' }}>Last Activity</th>
                    <th style={{ width: '15%' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(user => (
                    <tr key={user.id}>
                      <td>
                        <div>
                          <div className="fw-bold">{user.name}</div>
                          <div className="small text-muted">{user.email}</div>
                          <div className="small text-muted">{user.phone}</div>
                          <div className="small text-muted">📍 {user.location}</div>
                        </div>
                      </td>
                      <td>
                        <div className="mb-1">
                          <span className={`badge ${getRoleBadge(user.role)}`}>
                            {user.role.replace('_', ' ').toUpperCase()}
                          </span>
                        </div>
                        <span className={`badge ${getStatusBadge(user.status)}`}>
                          {user.status.replace('_', ' ')}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${getKYCBadge(user.kycStatus)}`}>
                          {user.kycStatus.replace('_', ' ').toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <div>
                          <div className="fw-bold">₹{(user.aum / 100000).toFixed(1)}L</div>
                          {user.totalClients && (
                            <div className="small text-muted">{user.totalClients} clients</div>
                          )}
                          {user.commission && (
                            <div className="small text-success">₹{user.commission.toLocaleString()} comm.</div>
                          )}
                        </div>
                      </td>
                      <td>
                        <div>
                          <div className="small">Joined: {new Date(user.joinDate).toLocaleDateString()}</div>
                          <div className="small text-muted">Last: {new Date(user.lastLogin).toLocaleDateString()}</div>
                        </div>
                      </td>
                      <td>
                        <div className="btn-group">
                          <button 
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => {
                              setSelectedUser(user);
                              setShowUserModal(true);
                            }}
                          >
                            <i className="fas fa-eye"></i>
                          </button>
                          <button className="btn btn-sm btn-outline-success">
                            <i className="fas fa-edit"></i>
                          </button>
                          <button className="btn btn-sm btn-outline-warning">
                            <i className="fas fa-ban"></i>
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
      </div>
    </div>
  );

  const renderBrokerManagement = () => {
    const brokers = users.filter(u => ['broker', 'rm'].includes(u.role));
    
    return (
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h6>Broker & RM Management</h6>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover mb-0" style={{ minWidth: '1000px' }}>
                  <thead className="table-light">
                    <tr>
                      <th style={{ width: '25%' }}>Broker Details</th>
                      <th style={{ width: '18%' }}>Performance</th>
                      <th style={{ width: '12%' }}>Clients</th>
                      <th style={{ width: '15%' }}>Commission</th>
                      <th style={{ width: '12%' }}>Status</th>
                      <th style={{ width: '18%' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {brokers.map(broker => (
                      <tr key={broker.id}>
                        <td>
                          <div>
                            <div className="fw-bold">{broker.name}</div>
                            <div className="small text-muted">{broker.email}</div>
                            <span className={`badge ${getRoleBadge(broker.role)} me-2`}>
                              {broker.role.toUpperCase()}
                            </span>
                            <span className="small text-muted">📍 {broker.location}</span>
                          </div>
                        </td>
                        <td>
                          <div>
                            <div className="fw-bold text-success">₹{(broker.aum / 10000000).toFixed(1)}Cr</div>
                            <div className="small text-muted">Total AUM</div>
                          </div>
                        </td>
                        <td>
                          <div>
                            <div className="fw-bold">{broker.totalClients || 0}</div>
                            <div className="small text-muted">Active clients</div>
                          </div>
                        </td>
                        <td>
                          <div>
                            <div className="fw-bold text-primary">₹{(broker.commission || 0).toLocaleString()}</div>
                            <div className="small text-muted">Monthly commission</div>
                          </div>
                        </td>
                        <td>
                          <span className={`badge ${getStatusBadge(broker.status)}`}>
                            {broker.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td>
                          <div className="btn-group">
                            <button className="btn btn-sm btn-outline-primary">
                              <i className="fas fa-chart-line"></i>
                            </button>
                            <button className="btn btn-sm btn-outline-success">
                              <i className="fas fa-users"></i>
                            </button>
                            <button className="btn btn-sm btn-outline-info">
                              <i className="fas fa-cog"></i>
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
        </div>
      </div>
    );
  };

  return (
    <div className="admin-advanced-user-management">
      <div className="container-fluid p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">👥 Advanced User Management</h2>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-primary">
              <i className="fas fa-cog me-2"></i>Settings
            </button>
            <button className="btn btn-success">
              <i className="fas fa-download me-2"></i>Export All
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="row mb-4">
          <div className="col-12">
            <ul className="nav nav-tabs">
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
                  className={`nav-link ${activeTab === 'users' ? 'active' : ''}`}
                  onClick={() => setActiveTab('users')}
                >
                  <i className="fas fa-users me-2"></i>All Users
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'brokers' ? 'active' : ''}`}
                  onClick={() => setActiveTab('brokers')}
                >
                  <i className="fas fa-briefcase me-2"></i>Brokers & RMs
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'analytics' ? 'active' : ''}`}
                  onClick={() => setActiveTab('analytics')}
                >
                  <i className="fas fa-chart-bar me-2"></i>User Analytics
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'users' && renderUserManagement()}
        {activeTab === 'brokers' && renderBrokerManagement()}
        {activeTab === 'analytics' && (
          <div className="text-center py-5">
            <i className="fas fa-chart-bar fa-3x text-muted mb-3"></i>
            <h5>User Analytics Dashboard</h5>
            <p className="text-muted">Comprehensive user behavior and engagement analytics</p>
          </div>
        )}

        {/* User Detail Modal */}
        {selectedUser && showUserModal && (
          <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-xl">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">
                    <i className="fas fa-user me-2"></i>
                    {selectedUser.name} - User Details
                  </h5>
                  <button
                    className="btn-close"
                    onClick={() => setShowUserModal(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-6">
                      <h6>Personal Information</h6>
                      <table className="table table-sm">
                        <tbody>
                          <tr><td><strong>Name:</strong></td><td>{selectedUser.name}</td></tr>
                          <tr><td><strong>Email:</strong></td><td>{selectedUser.email}</td></tr>
                          <tr><td><strong>Phone:</strong></td><td>{selectedUser.phone}</td></tr>
                          <tr><td><strong>Location:</strong></td><td>{selectedUser.location}</td></tr>
                          <tr><td><strong>Segment:</strong></td><td className="text-capitalize">{selectedUser.segment}</td></tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="col-md-6">
                      <h6>Account Information</h6>
                      <table className="table table-sm">
                        <tbody>
                          <tr><td><strong>Role:</strong></td><td>
                            <span className={`badge ${getRoleBadge(selectedUser.role)}`}>
                              {selectedUser.role.replace('_', ' ').toUpperCase()}
                            </span>
                          </td></tr>
                          <tr><td><strong>Status:</strong></td><td>
                            <span className={`badge ${getStatusBadge(selectedUser.status)}`}>
                              {selectedUser.status.replace('_', ' ')}
                            </span>
                          </td></tr>
                          <tr><td><strong>KYC Status:</strong></td><td>
                            <span className={`badge ${getKYCBadge(selectedUser.kycStatus)}`}>
                              {selectedUser.kycStatus.replace('_', ' ').toUpperCase()}
                            </span>
                          </td></tr>
                          <tr><td><strong>Join Date:</strong></td><td>{new Date(selectedUser.joinDate).toLocaleDateString()}</td></tr>
                          <tr><td><strong>Last Login:</strong></td><td>{new Date(selectedUser.lastLogin).toLocaleDateString()}</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="row mt-3">
                    <div className="col-md-6">
                      <h6>Financial Information</h6>
                      <div className="card bg-light">
                        <div className="card-body">
                          <div className="row text-center">
                            <div className="col-6">
                              <h5 className="text-primary">₹{(selectedUser.aum / 100000).toFixed(1)}L</h5>
                              <small>Total AUM</small>
                            </div>
                            <div className="col-6">
                              <h5 className="text-success">
                                {selectedUser.totalClients || 0}
                              </h5>
                              <small>Total Clients</small>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <h6>Permissions</h6>
                      <div className="d-flex flex-wrap gap-1">
                        {selectedUser.permissions.map(permission => (
                          <span key={permission} className="badge bg-secondary">
                            {permission.replace('_', ' ')}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button className="btn btn-outline-primary">
                    <i className="fas fa-edit me-2"></i>Edit User
                  </button>
                  <button className="btn btn-outline-warning">
                    <i className="fas fa-ban me-2"></i>Suspend
                  </button>
                  <button className="btn btn-outline-success">
                    <i className="fas fa-envelope me-2"></i>Send Message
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

export default AdminAdvancedUserManagement;