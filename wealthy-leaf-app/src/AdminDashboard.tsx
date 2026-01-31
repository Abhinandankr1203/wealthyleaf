import React, { useState, useEffect } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import UserManagement from './UserManagement';
import { getAdminDashboard } from './services/api';
import PlatformStats from './PlatformStats';
import AdminAnalyticsPage from './AdminAnalyticsPage';
import RolesPermissionsPage from './RolesPermissionsPage';
import ContentManagementPage from './ContentManagementPage';
import AdminAdvancedUserManagement from './AdminAdvancedUserManagement';
import CompliancePage from './CompliancePage';
import FundResearchPage from './FundResearchPage';
// import EnhancedAdminAnalytics from './EnhancedAdminAnalytics';

interface AdminMetrics {
  totalUsers: number;
  totalBrokers: number;
  totalAUM: number;
  newSignups: number;
  totalInvestors: number;
  activeSIPs: number;
  monthlyTransactions: number;
}

const DashboardHome = () => {
  const [metrics, setMetrics] = useState<AdminMetrics>({
    totalUsers: 2020,
    totalBrokers: 62,
    totalAUM: 245000000,
    newSignups: 180,
    totalInvestors: 1790,
    activeSIPs: 4850,
    monthlyTransactions: 5120
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  return (
    <>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">
          <i className="fas fa-shield-alt text-primary me-2"></i>
          Platform Administration
        </h1>
        <div className="btn-group">
          <button className="btn btn-primary-modern">
            <i className="fas fa-plus me-2"></i>Add User
          </button>
          <button className="btn btn-outline-primary">
            <i className="fas fa-download me-2"></i>Export Data
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">{metrics.totalUsers.toLocaleString()}</div>
            <div className="metric-label">Total Users</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">₹{metrics.totalAUM.toLocaleString()}</div>
            <div className="metric-label">Platform AUM</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">{metrics.totalBrokers}</div>
            <div className="metric-label">Active Brokers</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">{metrics.newSignups}</div>
            <div className="metric-label">New Signups (30d)</div>
          </div>
        </div>
      </div>

      {/* Secondary Metrics */}
      <div className="row mb-4 dashboard-grid equal-height-cards">
        <div className="col-md-4">
          <div className="enhanced-card">
            <div className="card-body text-center">
              <i className="fas fa-users fa-3x text-primary mb-3"></i>
              <h5>{metrics.totalInvestors.toLocaleString()}</h5>
              <p className="text-muted mb-0">Active Investors</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="enhanced-card">
            <div className="card-body text-center">
              <i className="fas fa-calendar-alt fa-3x text-success mb-3"></i>
              <h5>{metrics.activeSIPs.toLocaleString()}</h5>
              <p className="text-muted mb-0">Active SIPs</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="enhanced-card">
            <div className="card-body text-center">
              <i className="fas fa-exchange-alt fa-3x text-info mb-3"></i>
              <h5>{metrics.monthlyTransactions.toLocaleString()}</h5>
              <p className="text-muted mb-0">Monthly Transactions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row mb-4 dashboard-grid equal-height-cards">
        <div className="col-md-3">
          <div className="enhanced-card">
            <div className="card-body text-center">
              <i className="fas fa-users-cog fa-3x text-primary mb-3"></i>
              <h6 className="mb-2">User Management</h6>
              <p className="text-muted mb-3" style={{fontSize: '0.75rem'}}>Manage platform users</p>
              <button className="btn btn-outline-primary btn-sm">Manage</button>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="enhanced-card">
            <div className="card-body text-center">
              <i className="fas fa-chart-line fa-3x text-success mb-3"></i>
              <h6 className="mb-2">Platform Analytics</h6>
              <p className="text-muted mb-3" style={{fontSize: '0.75rem'}}>View detailed analytics</p>
              <button className="btn btn-outline-success btn-sm">View</button>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="enhanced-card">
            <div className="card-body text-center">
              <i className="fas fa-shield-alt fa-3x text-warning mb-3"></i>
              <h6 className="mb-2">Security Center</h6>
              <p className="text-muted mb-3" style={{fontSize: '0.75rem'}}>Monitor security</p>
              <button className="btn btn-outline-warning btn-sm">Monitor</button>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="enhanced-card">
            <div className="card-body text-center">
              <i className="fas fa-cog fa-3x text-info mb-3"></i>
              <h6 className="mb-2">System Settings</h6>
              <p className="text-muted mb-3" style={{fontSize: '0.75rem'}}>Configure platform</p>
              <button className="btn btn-outline-info btn-sm">Configure</button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="enhanced-card">
        <div className="card-header bg-transparent">
          <h5 className="mb-0">
            <i className="fas fa-clock text-primary me-2"></i>
            Recent Platform Activity
          </h5>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-6">
              <div className="d-flex align-items-center mb-3">
                <i className="fas fa-user-plus text-success me-3"></i>
                <div>
                  <div className="fw-bold">New broker registered</div>
                  <small className="text-muted">Mumbai Financial Services - 2 hours ago</small>
                </div>
              </div>
              <div className="d-flex align-items-center mb-3">
                <i className="fas fa-exclamation-triangle text-warning me-3"></i>
                <div>
                  <div className="fw-bold">Security alert resolved</div>
                  <small className="text-muted">Suspicious login attempt blocked - 4 hours ago</small>
                </div>
              </div>
              <div className="d-flex align-items-center mb-3">
                <i className="fas fa-chart-line text-info me-3"></i>
                <div>
                  <div className="fw-bold">Platform milestone reached</div>
                  <small className="text-muted">₹250 Cr AUM crossed - 6 hours ago</small>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="d-flex align-items-center mb-3">
                <i className="fas fa-server text-primary me-3"></i>
                <div>
                  <div className="fw-bold">System maintenance completed</div>
                  <small className="text-muted">Database optimization - 8 hours ago</small>
                </div>
              </div>
              <div className="d-flex align-items-center mb-3">
                <i className="fas fa-file-alt text-success me-3"></i>
                <div>
                  <div className="fw-bold">Compliance report generated</div>
                  <small className="text-muted">Monthly SEBI report - 12 hours ago</small>
                </div>
              </div>
              <div className="d-flex align-items-center mb-3">
                <i className="fas fa-bell text-warning me-3"></i>
                <div>
                  <div className="fw-bold">System alert</div>
                  <small className="text-muted">High traffic detected - 1 day ago</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const AdminDashboard = () => {
  return (
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar */}
        <nav
          id="sidebar"
          className="col-md-3 col-lg-2 d-md-block sidebar-modern sidebar collapse"
        >
          <div className="position-sticky pt-3">
            <ul className="nav flex-column">
              <li className="nav-item">
                <Link className="nav-link" to="/admin">
                  <i className="fas fa-tachometer-alt"></i> Dashboard
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/admin/analytics">
                  <i className="fas fa-chart-line"></i> Platform Analytics
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/admin/advanced-user-management">
                  <i className="fas fa-users-cog"></i> Advanced User Management
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/admin/user-management">
                  <i className="fas fa-users"></i> User Management
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/admin/roles-permissions">
                  <i className="fas fa-user-shield"></i> Roles & Permissions
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/admin/content-management">
                  <i className="fas fa-file-alt"></i> Content Management
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/admin/fund-management">
                  <i className="fas fa-chart-pie"></i> Fund Management
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/admin/compliance">
                  <i className="fas fa-shield-alt"></i> Compliance
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/admin/system-settings">
                  <i className="fas fa-cog"></i> System Settings
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* Main content */}
        <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
          <Routes>
            <Route path="/" element={<DashboardHome />} />

            <Route path="analytics" element={<AdminAnalyticsPage />} />
            <Route path="advanced-user-management" element={<AdminAdvancedUserManagement />} />
            <Route path="user-management" element={<UserManagement />} />
            <Route path="roles-permissions" element={<RolesPermissionsPage />} />
            <Route path="content-management" element={<ContentManagementPage />} />
            <Route path="fund-management" element={<FundResearchPage />} />
            <Route path="compliance" element={<CompliancePage />} />
            <Route path="system-settings" element={<div className="enhanced-card p-4 text-center"><h4>System Settings</h4><p>Advanced system configuration panel - Available in next update</p></div>} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
