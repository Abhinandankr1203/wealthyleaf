import React, { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import ClientTable, { Client } from './ClientTable';
import CommissionChart from './CommissionChart';
import { getBrokerDashboard, getBrokerClients } from './services/api';
import LeadsPage from './LeadsPage';
import RecentActivity from './RecentActivity';
import ClientManagementPage from './ClientManagementPage';
import CommissionTrackerPage from './CommissionTrackerPage';
import ModelPortfoliosPage from './ModelPortfoliosPage';
import BrokerAnalyticsPage from './BrokerAnalyticsPage';
import FundResearchPage from './FundResearchPage';
import CompliancePage from './CompliancePage';
import CommunicationPage from './CommunicationPage';
import BrokerClientOnboarding from './BrokerClientOnboarding';
import BrokerPortfolioAnalytics from './BrokerPortfolioAnalytics';
import BrokerReportingSystem from './BrokerReportingSystem';
import BrokerLeadManagement from './BrokerLeadManagement';

interface BrokerMetrics {
  totalAUM: number;
  totalClients: number;
  commissionYTD: number;
  activeSIPs: number;
  monthlyAUM: number;
}

interface CommissionData {
  date: string;
  commission: number;
}

const DashboardHome: React.FC = () => {
  const [metrics, setMetrics] = useState<BrokerMetrics | null>(null);
  const [commissionHistory, setCommissionHistory] = useState<CommissionData[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dashboardData, clientsData] = await Promise.all([
          getBrokerDashboard(),
          getBrokerClients(),
        ]);
        setMetrics(dashboardData.metrics);
        setCommissionHistory(dashboardData.commissionHistory);
        setClients(clientsData);
      } catch (err) {
        setError('Failed to fetch broker data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{height: '400px'}}>
        <div className="loading-skeleton" style={{width: '100%', height: '200px'}}></div>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  const totalSIPAmount = clients.reduce((sum, client) => sum + (client.totalAUM * 0.1), 0); // Assuming 10% is SIP
  const newClientsThisMonth = clients.filter(client => 
    new Date(client.joinDate) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
  ).length;

  return (
    <>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">
          <i className="fas fa-user-tie text-primary me-2"></i>
          Mutual Fund Distributor Dashboard
        </h1>
        <div className="btn-group">
          <button className="btn btn-primary-modern">
            <i className="fas fa-user-plus me-2"></i>Add Client
          </button>
          <button className="btn btn-outline-primary">
            <i className="fas fa-chart-line me-2"></i>Generate Report
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">₹{metrics?.totalAUM.toLocaleString()}</div>
            <div className="metric-label">Total AUM</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">{metrics?.totalClients}</div>
            <div className="metric-label">Active Clients</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">₹{metrics?.commissionYTD.toLocaleString()}</div>
            <div className="metric-label">Commission YTD</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">{newClientsThisMonth}</div>
            <div className="metric-label">New Clients (30d)</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="enhanced-card p-3 text-center">
            <i className="fas fa-users fa-2x text-primary mb-2"></i>
            <h6>Client Management</h6>
            <button className="btn btn-outline-primary btn-sm">Manage</button>
          </div>
        </div>
        <div className="col-md-3">
          <div className="enhanced-card p-3 text-center">
            <i className="fas fa-chart-pie fa-2x text-success mb-2"></i>
            <h6>Model Portfolios</h6>
            <button className="btn btn-outline-success btn-sm">Create</button>
          </div>
        </div>
        <div className="col-md-3">
          <div className="enhanced-card p-3 text-center">
            <i className="fas fa-search fa-2x text-info mb-2"></i>
            <h6>Fund Research</h6>
            <button className="btn btn-outline-info btn-sm">Research</button>
          </div>
        </div>
        <div className="col-md-3">
          <div className="enhanced-card p-3 text-center">
            <i className="fas fa-comments fa-2x text-warning mb-2"></i>
            <h6>Client Communication</h6>
            <button className="btn btn-outline-warning btn-sm">Message</button>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-8">
          {/* Commission Chart */}
          <div className="chart-container">
            <h5 className="chart-title">
              <i className="fas fa-money-bill-wave text-success me-2"></i>
              Commission Trends
            </h5>
            <CommissionChart data={commissionHistory} />
          </div>
        </div>
        <div className="col-md-4">
          {/* Top Clients */}
          <div className="enhanced-card p-4">
            <h5 className="mb-3">
              <i className="fas fa-crown text-warning me-2"></i>
              Top Clients by AUM
            </h5>
            {clients.slice(0, 5).map((client, index) => (
              <div key={client.id} className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <div className="fw-bold">{client.name}</div>
                  <small className="text-muted">{client.riskProfile}</small>
                </div>
                <div className="text-end">
                  <div className="fw-bold text-success">₹{client.totalAUM.toLocaleString()}</div>
                  <small className="text-muted">#{index + 1}</small>
                </div>
              </div>
            ))}
            <button className="btn btn-outline-primary btn-sm w-100 mt-2">View All Clients</button>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="row mt-4">
        <div className="col-md-12">
          <div className="enhanced-card p-4">
            <h5 className="mb-3">
              <i className="fas fa-clock text-info me-2"></i>
              Recent Activity
            </h5>
            <div className="row">
              <div className="col-md-6">
                <div className="d-flex align-items-center mb-3">
                  <i className="fas fa-user-plus text-success me-3"></i>
                  <div>
                    <div className="fw-bold">New client onboarded</div>
                    <small className="text-muted">John Doe - 2 hours ago</small>
                  </div>
                </div>
                <div className="d-flex align-items-center mb-3">
                  <i className="fas fa-calendar-alt text-primary me-3"></i>
                  <div>
                    <div className="fw-bold">SIP started</div>
                    <small className="text-muted">Jane Smith - Axis Bluechip Fund - 4 hours ago</small>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="d-flex align-items-center mb-3">
                  <i className="fas fa-money-bill-wave text-warning me-3"></i>
                  <div>
                    <div className="fw-bold">Commission received</div>
                    <small className="text-muted">₹2,500 from HDFC AMC - 6 hours ago</small>
                  </div>
                </div>
                <div className="d-flex align-items-center mb-3">
                  <i className="fas fa-chart-line text-info me-3"></i>
                  <div>
                    <div className="fw-bold">Portfolio rebalanced</div>
                    <small className="text-muted">Peter Jones - 1 day ago</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const BrokerDashboard: React.FC = () => {
  return (
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar */}
        <nav className="col-md-3 col-lg-2 d-md-block sidebar-modern sidebar collapse">
          <div className="position-sticky pt-3">
            <ul className="nav flex-column">
              <li className="nav-item">
                <Link className="nav-link" to="/broker">
                  <i className="fas fa-tachometer-alt"></i> Dashboard
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/broker/client-onboarding">
                  <i className="fas fa-user-plus"></i> Client Onboarding
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/broker/clients">
                  <i className="fas fa-users"></i> My Clients
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/broker/lead-management">
                  <i className="fas fa-funnel-dollar"></i> Lead Management
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/broker/leads">
                  <i className="fas fa-user-plus"></i> Leads
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/broker/model-portfolios">
                  <i className="fas fa-chart-pie"></i> Model Portfolios
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/broker/commission">
                  <i className="fas fa-money-bill-wave"></i> Commission Tracker
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/broker/portfolio-analytics">
                  <i className="fas fa-chart-line"></i> Portfolio Analytics
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/broker/reporting">
                  <i className="fas fa-file-alt"></i> Automated Reports
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/broker/analytics">
                  <i className="fas fa-chart-bar"></i> Business Analytics
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/broker/fund-research">
                  <i className="fas fa-search"></i> Fund Research
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/broker/compliance">
                  <i className="fas fa-shield-alt"></i> Compliance
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/broker/communication">
                  <i className="fas fa-comments"></i> Client Communication
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* Main content */}
        <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/client-onboarding" element={<BrokerClientOnboarding />} />
            <Route path="/clients" element={<ClientManagementPage />} />
            <Route path="/lead-management" element={<BrokerLeadManagement />} />
            <Route path="/leads" element={<LeadsPage />} />
            <Route path="/model-portfolios" element={<ModelPortfoliosPage />} />
            <Route path="/commission" element={<CommissionTrackerPage />} />
            <Route path="/portfolio-analytics" element={<BrokerPortfolioAnalytics />} />
            <Route path="/reporting" element={<BrokerReportingSystem />} />
            <Route path="/analytics" element={<BrokerAnalyticsPage />} />
            <Route path="/fund-research" element={<FundResearchPage />} />
            <Route path="/compliance" element={<CompliancePage />} />
            <Route path="/communication" element={<CommunicationPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default BrokerDashboard;