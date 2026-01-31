import React, { useState, useEffect } from 'react';

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  source: 'website' | 'referral' | 'social_media' | 'cold_call' | 'event' | 'advertisement';
  status: 'new' | 'contacted' | 'qualified' | 'proposal_sent' | 'negotiation' | 'converted' | 'lost';
  score: number;
  estimatedAUM: number;
  riskProfile: 'conservative' | 'moderate' | 'aggressive' | 'unknown';
  lastContact: string;
  nextFollowUp: string;
  notes: string[];
  assignedTo: string;
  createdDate: string;
  convertedDate?: string;
  lostReason?: string;
  tags: string[];
}

interface LeadActivity {
  id: string;
  leadId: string;
  type: 'call' | 'email' | 'meeting' | 'proposal' | 'follow_up';
  description: string;
  date: string;
  outcome: 'positive' | 'neutral' | 'negative';
  nextAction?: string;
}

const BrokerLeadManagement: React.FC = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>([]);
  const [leadActivities, setLeadActivities] = useState<LeadActivity[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [showAddLeadModal, setShowAddLeadModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'pipeline' | 'activities' | 'analytics'>('pipeline');
  const [filters, setFilters] = useState({
    status: 'all',
    source: 'all',
    assignedTo: 'all',
    searchTerm: ''
  });

  useEffect(() => {
    // Load demo lead data
    const demoLeads: Lead[] = [
      {
        id: '1',
        name: 'Arjun Mehta',
        email: 'arjun.mehta@email.com',
        phone: '+91 98765 43210',
        source: 'website',
        status: 'qualified',
        score: 85,
        estimatedAUM: 1500000,
        riskProfile: 'moderate',
        lastContact: '2024-02-08',
        nextFollowUp: '2024-02-12',
        notes: ['Interested in ELSS funds', 'Looking for tax-saving options', 'Has existing portfolio with competitor'],
        assignedTo: 'Amit Patel',
        createdDate: '2024-01-15',
        tags: ['high-value', 'tax-planning', 'competitor-client']
      },
      {
        id: '2',
        name: 'Kavya Singh',
        email: 'kavya.singh@email.com',
        phone: '+91 87654 32109',
        source: 'referral',
        status: 'proposal_sent',
        score: 92,
        estimatedAUM: 2500000,
        riskProfile: 'aggressive',
        lastContact: '2024-02-09',
        nextFollowUp: '2024-02-13',
        notes: ['Referred by existing client Rajesh Kumar', 'Interested in equity funds', 'Quick decision maker'],
        assignedTo: 'Amit Patel',
        createdDate: '2024-01-20',
        tags: ['referral', 'high-value', 'equity-focused']
      },
      {
        id: '3',
        name: 'Rohit Sharma',
        email: 'rohit.sharma@email.com',
        phone: '+91 76543 21098',
        source: 'social_media',
        status: 'new',
        score: 45,
        estimatedAUM: 500000,
        riskProfile: 'unknown',
        lastContact: '2024-02-10',
        nextFollowUp: '2024-02-11',
        notes: ['Contacted through LinkedIn', 'First-time investor', 'Needs education'],
        assignedTo: 'Amit Patel',
        createdDate: '2024-02-10',
        tags: ['first-time', 'social-media', 'education-needed']
      },
      {
        id: '4',
        name: 'Priya Gupta',
        email: 'priya.gupta@email.com',
        phone: '+91 65432 10987',
        source: 'event',
        status: 'converted',
        score: 95,
        estimatedAUM: 3000000,
        riskProfile: 'moderate',
        lastContact: '2024-01-25',
        nextFollowUp: '',
        notes: ['Met at investment seminar', 'Very knowledgeable', 'Quick conversion'],
        assignedTo: 'Amit Patel',
        createdDate: '2024-01-10',
        convertedDate: '2024-01-25',
        tags: ['converted', 'seminar', 'high-value']
      }
    ];

    const demoActivities: LeadActivity[] = [
      {
        id: '1',
        leadId: '1',
        type: 'call',
        description: 'Initial discovery call - discussed investment goals and risk tolerance',
        date: '2024-02-08',
        outcome: 'positive',
        nextAction: 'Send ELSS fund recommendations'
      },
      {
        id: '2',
        leadId: '2',
        type: 'proposal',
        description: 'Sent comprehensive investment proposal with equity fund recommendations',
        date: '2024-02-09',
        outcome: 'positive',
        nextAction: 'Follow up on proposal feedback'
      },
      {
        id: '3',
        leadId: '3',
        type: 'email',
        description: 'Sent introductory email with mutual fund basics',
        date: '2024-02-10',
        outcome: 'neutral',
        nextAction: 'Schedule educational call'
      }
    ];

    setLeads(demoLeads);
    setFilteredLeads(demoLeads);
    setLeadActivities(demoActivities);
  }, []);

  useEffect(() => {
    let filtered = leads;

    if (filters.status !== 'all') {
      filtered = filtered.filter(lead => lead.status === filters.status);
    }
    if (filters.source !== 'all') {
      filtered = filtered.filter(lead => lead.source === filters.source);
    }
    if (filters.searchTerm) {
      filtered = filtered.filter(lead =>
        lead.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(filters.searchTerm.toLowerCase())
      );
    }

    setFilteredLeads(filtered);
  }, [filters, leads]);

  const getStatusBadge = (status: string) => {
    const badges = {
      new: 'bg-info',
      contacted: 'bg-primary',
      qualified: 'bg-warning',
      proposal_sent: 'bg-secondary',
      negotiation: 'bg-dark',
      converted: 'bg-success',
      lost: 'bg-danger'
    };
    return badges[status as keyof typeof badges] || 'bg-secondary';
  };

  const getSourceIcon = (source: string) => {
    const icons = {
      website: 'fas fa-globe',
      referral: 'fas fa-user-friends',
      social_media: 'fas fa-share-alt',
      cold_call: 'fas fa-phone',
      event: 'fas fa-calendar',
      advertisement: 'fas fa-bullhorn'
    };
    return icons[source as keyof typeof icons] || 'fas fa-question';
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-danger';
  };

  const getLeadStats = () => {
    return {
      totalLeads: leads.length,
      newLeads: leads.filter(l => l.status === 'new').length,
      qualifiedLeads: leads.filter(l => l.status === 'qualified').length,
      convertedLeads: leads.filter(l => l.status === 'converted').length,
      conversionRate: (leads.filter(l => l.status === 'converted').length / leads.length) * 100,
      avgScore: leads.reduce((sum, l) => sum + l.score, 0) / leads.length,
      totalPipelineValue: leads.filter(l => l.status !== 'converted' && l.status !== 'lost')
        .reduce((sum, l) => sum + l.estimatedAUM, 0)
    };
  };

  const stats = getLeadStats();

  const renderPipeline = () => (
    <div className="row">
      {/* Lead Stats */}
      <div className="col-12 mb-4">
        <div className="row">
          <div className="col-md-2">
            <div className="card bg-primary text-white">
              <div className="card-body text-center">
                <h6>Total Leads</h6>
                <h4>{stats.totalLeads}</h4>
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card bg-info text-white">
              <div className="card-body text-center">
                <h6>New Leads</h6>
                <h4>{stats.newLeads}</h4>
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card bg-warning text-white">
              <div className="card-body text-center">
                <h6>Qualified</h6>
                <h4>{stats.qualifiedLeads}</h4>
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card bg-success text-white">
              <div className="card-body text-center">
                <h6>Converted</h6>
                <h4>{stats.convertedLeads}</h4>
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card bg-gradient-warning text-white">
              <div className="card-body text-center">
                <h6>Conversion Rate</h6>
                <h4>{stats.conversionRate.toFixed(1)}%</h4>
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card bg-gradient-primary text-white">
              <div className="card-body text-center">
                <h6>Pipeline Value</h6>
                <h4>₹{(stats.totalPipelineValue / 100000).toFixed(1)}L</h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="col-12 mb-4">
        <div className="card">
          <div className="card-body">
            <div className="row">
              <div className="col-md-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search leads..."
                  value={filters.searchTerm}
                  onChange={(e) => setFilters({...filters, searchTerm: e.target.value})}
                />
              </div>
              <div className="col-md-2">
                <select
                  className="form-select"
                  value={filters.status}
                  onChange={(e) => setFilters({...filters, status: e.target.value})}
                >
                  <option value="all">All Status</option>
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="qualified">Qualified</option>
                  <option value="proposal_sent">Proposal Sent</option>
                  <option value="negotiation">Negotiation</option>
                  <option value="converted">Converted</option>
                  <option value="lost">Lost</option>
                </select>
              </div>
              <div className="col-md-2">
                <select
                  className="form-select"
                  value={filters.source}
                  onChange={(e) => setFilters({...filters, source: e.target.value})}
                >
                  <option value="all">All Sources</option>
                  <option value="website">Website</option>
                  <option value="referral">Referral</option>
                  <option value="social_media">Social Media</option>
                  <option value="cold_call">Cold Call</option>
                  <option value="event">Event</option>
                  <option value="advertisement">Advertisement</option>
                </select>
              </div>
              <div className="col-md-3">
                <button 
                  className="btn btn-primary"
                  onClick={() => setShowAddLeadModal(true)}
                >
                  <i className="fas fa-plus me-2"></i>Add New Lead
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Leads Table */}
      <div className="col-12">
        <div className="card">
          <div className="card-header">
            <h6>Lead Pipeline ({filteredLeads.length} leads)</h6>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0" style={{ minWidth: '1000px' }}>
                <thead className="table-light">
                  <tr>
                    <th style={{ width: '25%' }}>Lead Details</th>
                    <th style={{ width: '18%' }}>Source & Score</th>
                    <th style={{ width: '12%' }}>Status</th>
                    <th style={{ width: '15%' }}>Estimated AUM</th>
                    <th style={{ width: '15%' }}>Next Follow-up</th>
                    <th style={{ width: '15%' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLeads.map(lead => (
                    <tr key={lead.id}>
                      <td>
                        <div className="flex-grow-1 min-width-0">
                          <div className="fw-bold text-truncate" title={lead.name}>{lead.name}</div>
                          <div className="small text-muted text-truncate" title={lead.email}>{lead.email}</div>
                          <div className="small text-muted text-truncate" title={lead.phone}>{lead.phone}</div>
                          <div className="mt-1">
                            {lead.tags.slice(0, 2).map(tag => (
                              <span key={tag} className="badge bg-light text-dark me-1 mb-1">
                                {tag}
                              </span>
                            ))}
                            {lead.tags.length > 2 && (
                              <span className="badge bg-secondary">+{lead.tags.length - 2}</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center mb-1">
                          <i className={`${getSourceIcon(lead.source)} me-2`}></i>
                          <span className="text-capitalize">{lead.source.replace('_', ' ')}</span>
                        </div>
                        <div className={`fw-bold ${getScoreColor(lead.score)}`}>
                          Score: {lead.score}/100
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${getStatusBadge(lead.status)}`}>
                          {lead.status.replace('_', ' ').toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <div className="fw-bold text-success">₹{(lead.estimatedAUM / 100000).toFixed(1)}L</div>
                        <div className="small text-muted text-capitalize">{lead.riskProfile} risk</div>
                      </td>
                      <td>
                        {lead.nextFollowUp ? (
                          <div>
                            <div className="fw-bold">{new Date(lead.nextFollowUp).toLocaleDateString()}</div>
                            <div className="small text-muted">
                              {Math.ceil((new Date(lead.nextFollowUp).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))} days
                            </div>
                          </div>
                        ) : (
                          <span className="text-muted">-</span>
                        )}
                      </td>
                      <td>
                        <div className="btn-group">
                          <button 
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => {
                              setSelectedLead(lead);
                              setShowLeadModal(true);
                            }}
                          >
                            <i className="fas fa-eye"></i>
                          </button>
                          <button className="btn btn-sm btn-outline-success">
                            <i className="fas fa-phone"></i>
                          </button>
                          <button className="btn btn-sm btn-outline-info">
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
        </div>
      </div>
    </div>
  );

  const renderActivities = () => (
    <div className="row">
      <div className="col-12">
        <div className="card">
          <div className="card-header">
            <h6>Recent Lead Activities</h6>
          </div>
          <div className="card-body">
            {leadActivities.map(activity => {
              const lead = leads.find(l => l.id === activity.leadId);
              return (
                <div key={activity.id} className="d-flex align-items-start mb-3 pb-3 border-bottom">
                  <div className="me-3">
                    <i className={`fas ${
                      activity.type === 'call' ? 'fa-phone' :
                      activity.type === 'email' ? 'fa-envelope' :
                      activity.type === 'meeting' ? 'fa-users' :
                      activity.type === 'proposal' ? 'fa-file-alt' : 'fa-clock'
                    } text-primary`}></i>
                  </div>
                  <div className="flex-grow-1">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <div className="fw-bold">{lead?.name}</div>
                        <div className="text-muted small">{activity.description}</div>
                        {activity.nextAction && (
                          <div className="small text-info mt-1">
                            <i className="fas fa-arrow-right me-1"></i>
                            Next: {activity.nextAction}
                          </div>
                        )}
                      </div>
                      <div className="text-end">
                        <div className="small text-muted">{new Date(activity.date).toLocaleDateString()}</div>
                        <span className={`badge ${
                          activity.outcome === 'positive' ? 'bg-success' :
                          activity.outcome === 'negative' ? 'bg-danger' : 'bg-secondary'
                        }`}>
                          {activity.outcome}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="broker-lead-management">
      <div className="container-fluid p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">🎯 Lead Management System</h2>
          <div className="d-flex gap-2">
            <button className="btn btn-outline-primary">
              <i className="fas fa-download me-2"></i>Export Leads
            </button>
            <button className="btn btn-success">
              <i className="fas fa-upload me-2"></i>Import Leads
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="row mb-4">
          <div className="col-12">
            <ul className="nav nav-tabs">
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'pipeline' ? 'active' : ''}`}
                  onClick={() => setActiveTab('pipeline')}
                >
                  <i className="fas fa-funnel-dollar me-2"></i>Lead Pipeline
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'activities' ? 'active' : ''}`}
                  onClick={() => setActiveTab('activities')}
                >
                  <i className="fas fa-history me-2"></i>Activities
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'analytics' ? 'active' : ''}`}
                  onClick={() => setActiveTab('analytics')}
                >
                  <i className="fas fa-chart-bar me-2"></i>Analytics
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'pipeline' && renderPipeline()}
        {activeTab === 'activities' && renderActivities()}
        {activeTab === 'analytics' && (
          <div className="text-center py-5">
            <i className="fas fa-chart-line fa-3x text-muted mb-3"></i>
            <h5>Lead Analytics Dashboard</h5>
            <p className="text-muted">Conversion rates, source performance, and lead scoring analytics</p>
          </div>
        )}

        {/* Lead Detail Modal */}
        {selectedLead && showLeadModal && (
          <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">
                    <i className="fas fa-user me-2"></i>
                    {selectedLead.name} - Lead Details
                  </h5>
                  <button
                    className="btn-close"
                    onClick={() => setShowLeadModal(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-6">
                      <h6>Contact Information</h6>
                      <p><strong>Email:</strong> {selectedLead.email}</p>
                      <p><strong>Phone:</strong> {selectedLead.phone}</p>
                      <p><strong>Source:</strong> {selectedLead.source.replace('_', ' ')}</p>
                      <p><strong>Assigned To:</strong> {selectedLead.assignedTo}</p>
                    </div>
                    <div className="col-md-6">
                      <h6>Lead Information</h6>
                      <p><strong>Score:</strong> <span className={getScoreColor(selectedLead.score)}>{selectedLead.score}/100</span></p>
                      <p><strong>Estimated AUM:</strong> ₹{(selectedLead.estimatedAUM / 100000).toFixed(1)}L</p>
                      <p><strong>Risk Profile:</strong> {selectedLead.riskProfile}</p>
                      <p><strong>Status:</strong> 
                        <span className={`badge ${getStatusBadge(selectedLead.status)} ms-2`}>
                          {selectedLead.status.replace('_', ' ')}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div className="row mt-3">
                    <div className="col-12">
                      <h6>Notes</h6>
                      <ul className="list-unstyled">
                        {selectedLead.notes.map((note, index) => (
                          <li key={index} className="mb-1">
                            <i className="fas fa-sticky-note me-2 text-warning"></i>
                            {note}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button className="btn btn-outline-primary">
                    <i className="fas fa-phone me-2"></i>Call
                  </button>
                  <button className="btn btn-outline-success">
                    <i className="fas fa-envelope me-2"></i>Email
                  </button>
                  <button className="btn btn-primary">
                    <i className="fas fa-edit me-2"></i>Update Status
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

export default BrokerLeadManagement;