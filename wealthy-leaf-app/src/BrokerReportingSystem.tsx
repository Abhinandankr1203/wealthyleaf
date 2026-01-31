import React, { useState, useEffect } from 'react';

interface ReportTemplate {
  id: string;
  name: string;
  type: 'client_statement' | 'performance_report' | 'tax_report' | 'commission_report' | 'compliance_report';
  description: string;
  frequency: 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'yearly' | 'on_demand';
  recipients: string[];
  lastGenerated: string;
  status: 'active' | 'inactive';
  format: 'pdf' | 'excel' | 'email';
}

interface ScheduledReport {
  id: string;
  templateId: string;
  templateName: string;
  nextRun: string;
  frequency: string;
  recipients: number;
  status: 'scheduled' | 'running' | 'completed' | 'failed';
}

interface ReportHistory {
  id: string;
  reportName: string;
  generatedDate: string;
  generatedBy: string;
  recipients: string[];
  status: 'sent' | 'failed' | 'pending';
  downloadUrl: string;
}

const BrokerReportingSystem: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'templates' | 'scheduled' | 'history' | 'create'>('templates');
  const [reportTemplates, setReportTemplates] = useState<ReportTemplate[]>([]);
  const [scheduledReports, setScheduledReports] = useState<ScheduledReport[]>([]);
  const [reportHistory, setReportHistory] = useState<ReportHistory[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    // Load demo data
    const demoTemplates: ReportTemplate[] = [
      {
        id: '1',
        name: 'Monthly Client Portfolio Statement',
        type: 'client_statement',
        description: 'Comprehensive portfolio statement with holdings, performance, and transactions',
        frequency: 'monthly',
        recipients: ['client@email.com', 'backup@email.com'],
        lastGenerated: '2024-02-01',
        status: 'active',
        format: 'pdf'
      },
      {
        id: '2',
        name: 'Quarterly Performance Report',
        type: 'performance_report',
        description: 'Detailed performance analysis with benchmarking and risk metrics',
        frequency: 'quarterly',
        recipients: ['client@email.com'],
        lastGenerated: '2024-01-01',
        status: 'active',
        format: 'pdf'
      },
      {
        id: '3',
        name: 'Annual Tax Report',
        type: 'tax_report',
        description: 'Capital gains, dividend income, and tax implications summary',
        frequency: 'yearly',
        recipients: ['client@email.com', 'ca@email.com'],
        lastGenerated: '2024-03-31',
        status: 'active',
        format: 'excel'
      },
      {
        id: '4',
        name: 'Weekly Commission Summary',
        type: 'commission_report',
        description: 'Commission earned, trail income, and business metrics',
        frequency: 'weekly',
        recipients: ['broker@email.com'],
        lastGenerated: '2024-02-05',
        status: 'active',
        format: 'excel'
      }
    ];

    const demoScheduled: ScheduledReport[] = [
      {
        id: '1',
        templateId: '1',
        templateName: 'Monthly Client Portfolio Statement',
        nextRun: '2024-03-01',
        frequency: 'Monthly',
        recipients: 25,
        status: 'scheduled'
      },
      {
        id: '2',
        templateId: '2',
        templateName: 'Quarterly Performance Report',
        nextRun: '2024-04-01',
        frequency: 'Quarterly',
        recipients: 25,
        status: 'scheduled'
      },
      {
        id: '3',
        templateId: '4',
        templateName: 'Weekly Commission Summary',
        nextRun: '2024-02-12',
        frequency: 'Weekly',
        recipients: 1,
        status: 'running'
      }
    ];

    const demoHistory: ReportHistory[] = [
      {
        id: '1',
        reportName: 'Monthly Client Portfolio Statement - January 2024',
        generatedDate: '2024-02-01',
        generatedBy: 'System Auto',
        recipients: ['25 clients'],
        status: 'sent',
        downloadUrl: '#'
      },
      {
        id: '2',
        reportName: 'Weekly Commission Summary - Week 5',
        generatedDate: '2024-02-05',
        generatedBy: 'Broker Admin',
        recipients: ['broker@email.com'],
        status: 'sent',
        downloadUrl: '#'
      },
      {
        id: '3',
        reportName: 'Quarterly Performance Report - Q4 2023',
        generatedDate: '2024-01-15',
        generatedBy: 'System Auto',
        recipients: ['25 clients'],
        status: 'sent',
        downloadUrl: '#'
      }
    ];

    setReportTemplates(demoTemplates);
    setScheduledReports(demoScheduled);
    setReportHistory(demoHistory);
  }, []);

  const getStatusBadge = (status: string) => {
    const badges = {
      active: 'bg-success',
      inactive: 'bg-secondary',
      scheduled: 'bg-info',
      running: 'bg-warning',
      completed: 'bg-success',
      failed: 'bg-danger',
      sent: 'bg-success',
      pending: 'bg-warning'
    };
    return badges[status as keyof typeof badges] || 'bg-secondary';
  };

  const getTypeIcon = (type: string) => {
    const icons = {
      client_statement: 'fas fa-file-alt',
      performance_report: 'fas fa-chart-line',
      tax_report: 'fas fa-calculator',
      commission_report: 'fas fa-money-bill-wave',
      compliance_report: 'fas fa-shield-alt'
    };
    return icons[type as keyof typeof icons] || 'fas fa-file';
  };

  const renderTemplates = () => (
    <div className="row">
      <div className="col-12">
        <div className="card">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h5>Report Templates</h5>
            <button 
              className="btn btn-primary"
              onClick={() => setShowCreateModal(true)}
            >
              <i className="fas fa-plus me-2"></i>Create Template
            </button>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0" style={{ minWidth: '900px' }}>
                <thead className="table-light">
                  <tr>
                    <th style={{ width: '20%' }}>Template Name</th>
                    <th style={{ width: '12%' }}>Type</th>
                    <th style={{ width: '12%' }}>Frequency</th>
                    <th style={{ width: '18%' }}>Recipients</th>
                    <th style={{ width: '15%' }}>Last Generated</th>
                    <th style={{ width: '10%' }}>Status</th>
                    <th style={{ width: '13%' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {reportTemplates.map(template => (
                    <tr key={template.id}>
                      <td>
                        <div className="d-flex align-items-center">
                          <i className={`${getTypeIcon(template.type)} me-2 text-primary`}></i>
                          <div>
                            <div className="fw-bold">{template.name}</div>
                            <small className="text-muted">{template.description}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="badge bg-light text-dark">
                          {template.type.replace('_', ' ').toUpperCase()}
                        </span>
                      </td>
                      <td className="text-capitalize">{template.frequency}</td>
                      <td>{template.recipients.length} recipients</td>
                      <td>{new Date(template.lastGenerated).toLocaleDateString()}</td>
                      <td>
                        <span className={`badge ${getStatusBadge(template.status)}`}>
                          {template.status.toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <div className="btn-group">
                          <button className="btn btn-sm btn-outline-primary">
                            <i className="fas fa-play"></i>
                          </button>
                          <button className="btn btn-sm btn-outline-secondary">
                            <i className="fas fa-edit"></i>
                          </button>
                          <button className="btn btn-sm btn-outline-danger">
                            <i className="fas fa-trash"></i>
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

  const renderScheduled = () => (
    <div className="row">
      <div className="col-12">
        <div className="card">
          <div className="card-header">
            <h5>Scheduled Reports</h5>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead>
                  <tr>
                    <th>Report Name</th>
                    <th>Next Run</th>
                    <th>Frequency</th>
                    <th>Recipients</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {scheduledReports.map(report => (
                    <tr key={report.id}>
                      <td className="fw-bold">{report.templateName}</td>
                      <td>{new Date(report.nextRun).toLocaleDateString()}</td>
                      <td>{report.frequency}</td>
                      <td>{report.recipients} recipients</td>
                      <td>
                        <span className={`badge ${getStatusBadge(report.status)}`}>
                          {report.status.toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <div className="btn-group">
                          <button className="btn btn-sm btn-outline-success">
                            <i className="fas fa-play"></i>
                          </button>
                          <button className="btn btn-sm btn-outline-warning">
                            <i className="fas fa-pause"></i>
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

  const renderHistory = () => (
    <div className="row">
      <div className="col-12">
        <div className="card">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h5>Report History</h5>
            <div className="d-flex gap-2">
              <input 
                type="date" 
                className="form-control" 
                style={{ width: 'auto' }}
                placeholder="From Date"
              />
              <input 
                type="date" 
                className="form-control" 
                style={{ width: 'auto' }}
                placeholder="To Date"
              />
              <button className="btn btn-outline-primary">Filter</button>
            </div>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead>
                  <tr>
                    <th>Report Name</th>
                    <th>Generated Date</th>
                    <th>Generated By</th>
                    <th>Recipients</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {reportHistory.map(report => (
                    <tr key={report.id}>
                      <td className="fw-bold">{report.reportName}</td>
                      <td>{new Date(report.generatedDate).toLocaleDateString()}</td>
                      <td>{report.generatedBy}</td>
                      <td>{report.recipients.join(', ')}</td>
                      <td>
                        <span className={`badge ${getStatusBadge(report.status)}`}>
                          {report.status.toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <div className="btn-group">
                          <button className="btn btn-sm btn-outline-primary">
                            <i className="fas fa-download"></i>
                          </button>
                          <button className="btn btn-sm btn-outline-info">
                            <i className="fas fa-eye"></i>
                          </button>
                          <button className="btn btn-sm btn-outline-success">
                            <i className="fas fa-share"></i>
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

  const renderCreateReport = () => (
    <div className="row">
      <div className="col-md-8">
        <div className="card">
          <div className="card-header">
            <h5>Generate Custom Report</h5>
          </div>
          <div className="card-body">
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Report Type</label>
                <select className="form-select">
                  <option value="">Select Report Type</option>
                  <option value="client_statement">Client Portfolio Statement</option>
                  <option value="performance_report">Performance Analysis</option>
                  <option value="tax_report">Tax Summary Report</option>
                  <option value="commission_report">Commission Report</option>
                  <option value="compliance_report">Compliance Report</option>
                </select>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Report Period</label>
                <select className="form-select">
                  <option value="current_month">Current Month</option>
                  <option value="last_month">Last Month</option>
                  <option value="current_quarter">Current Quarter</option>
                  <option value="last_quarter">Last Quarter</option>
                  <option value="current_year">Current Year</option>
                  <option value="custom">Custom Period</option>
                </select>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Client Selection</label>
                <select className="form-select">
                  <option value="all">All Clients</option>
                  <option value="active">Active Clients Only</option>
                  <option value="high_value">High Value Clients</option>
                  <option value="custom">Select Specific Clients</option>
                </select>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Output Format</label>
                <select className="form-select">
                  <option value="pdf">PDF Document</option>
                  <option value="excel">Excel Spreadsheet</option>
                  <option value="email">Email Summary</option>
                </select>
              </div>
              <div className="col-12 mb-3">
                <label className="form-label">Email Recipients</label>
                <textarea 
                  className="form-control" 
                  rows={3}
                  placeholder="Enter email addresses separated by commas"
                ></textarea>
              </div>
              <div className="col-12">
                <div className="d-flex gap-2">
                  <button className="btn btn-primary">
                    <i className="fas fa-play me-2"></i>Generate Report
                  </button>
                  <button className="btn btn-outline-secondary">
                    <i className="fas fa-save me-2"></i>Save as Template
                  </button>
                  <button className="btn btn-outline-info">
                    <i className="fas fa-eye me-2"></i>Preview
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card">
          <div className="card-header">
            <h6>Quick Actions</h6>
          </div>
          <div className="card-body">
            <div className="d-grid gap-2">
              <button className="btn btn-outline-primary">
                <i className="fas fa-file-alt me-2"></i>Monthly Statements
              </button>
              <button className="btn btn-outline-success">
                <i className="fas fa-chart-line me-2"></i>Performance Reports
              </button>
              <button className="btn btn-outline-warning">
                <i className="fas fa-calculator me-2"></i>Tax Reports
              </button>
              <button className="btn btn-outline-info">
                <i className="fas fa-money-bill-wave me-2"></i>Commission Summary
              </button>
            </div>
          </div>
        </div>
        <div className="card mt-3">
          <div className="card-header">
            <h6>Report Statistics</h6>
          </div>
          <div className="card-body">
            <div className="row text-center">
              <div className="col-6">
                <h4 className="text-primary">156</h4>
                <small>Reports Generated</small>
              </div>
              <div className="col-6">
                <h4 className="text-success">98.5%</h4>
                <small>Success Rate</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="broker-reporting-system">
      <div className="container-fluid p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">📊 Automated Reporting System</h2>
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
                  className={`nav-link ${activeTab === 'templates' ? 'active' : ''}`}
                  onClick={() => setActiveTab('templates')}
                >
                  <i className="fas fa-file-alt me-2"></i>Templates
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'scheduled' ? 'active' : ''}`}
                  onClick={() => setActiveTab('scheduled')}
                >
                  <i className="fas fa-clock me-2"></i>Scheduled
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'history' ? 'active' : ''}`}
                  onClick={() => setActiveTab('history')}
                >
                  <i className="fas fa-history me-2"></i>History
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'create' ? 'active' : ''}`}
                  onClick={() => setActiveTab('create')}
                >
                  <i className="fas fa-plus me-2"></i>Create Report
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'templates' && renderTemplates()}
        {activeTab === 'scheduled' && renderScheduled()}
        {activeTab === 'history' && renderHistory()}
        {activeTab === 'create' && renderCreateReport()}

        {/* System Status */}
        <div className="row mt-4">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h5>📈 Reporting System Status</h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-3">
                    <div className="text-center p-3 border rounded">
                      <h6>Active Templates</h6>
                      <h4 className="text-primary">{reportTemplates.filter(t => t.status === 'active').length}</h4>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="text-center p-3 border rounded">
                      <h6>Scheduled Reports</h6>
                      <h4 className="text-info">{scheduledReports.length}</h4>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="text-center p-3 border rounded">
                      <h6>Reports This Month</h6>
                      <h4 className="text-success">42</h4>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="text-center p-3 border rounded">
                      <h6>Success Rate</h6>
                      <h4 className="text-warning">98.5%</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrokerReportingSystem;