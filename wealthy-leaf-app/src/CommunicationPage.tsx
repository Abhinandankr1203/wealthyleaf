import React, { useState, useEffect } from 'react';

interface Message {
  id: string;
  clientId: string;
  clientName: string;
  subject: string;
  content: string;
  timestamp: string;
  status: 'unread' | 'read' | 'replied';
  priority: 'low' | 'medium' | 'high';
  type: 'inquiry' | 'complaint' | 'request' | 'feedback';
}

interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: 'active' | 'inactive';
  lastContact: string;
}

interface CommunicationStats {
  totalMessages: number;
  unreadMessages: number;
  avgResponseTime: string;
  clientSatisfaction: number;
}

const CommunicationPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [stats, setStats] = useState<CommunicationStats>({
    totalMessages: 0,
    unreadMessages: 0,
    avgResponseTime: '0h',
    clientSatisfaction: 0
  });
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [showComposeModal, setShowComposeModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'inbox' | 'sent' | 'clients'>('inbox');
  const [filters, setFilters] = useState({
    status: 'all',
    priority: 'all',
    type: 'all',
    searchTerm: ''
  });

  const [newMessage, setNewMessage] = useState({
    clientId: '',
    subject: '',
    content: '',
    priority: 'medium' as Message['priority']
  });

  const [replyContent, setReplyContent] = useState('');

  useEffect(() => {
    // Load demo messages and clients
    const demoClients: Client[] = [
      {
        id: '1',
        name: 'Rajesh Kumar',
        email: 'rajesh.kumar@email.com',
        phone: '+91 98765 43210',
        status: 'active',
        lastContact: '2024-03-20'
      },
      {
        id: '2',
        name: 'Priya Sharma',
        email: 'priya.sharma@email.com',
        phone: '+91 87654 32109',
        status: 'active',
        lastContact: '2024-03-19'
      },
      {
        id: '3',
        name: 'Amit Patel',
        email: 'amit.patel@email.com',
        phone: '+91 76543 21098',
        status: 'active',
        lastContact: '2024-03-18'
      },
      {
        id: '4',
        name: 'Sunita Reddy',
        email: 'sunita.reddy@email.com',
        phone: '+91 65432 10987',
        status: 'inactive',
        lastContact: '2024-03-15'
      }
    ];

    const demoMessages: Message[] = [
      {
        id: '1',
        clientId: '1',
        clientName: 'Rajesh Kumar',
        subject: 'Query about SIP investment options',
        content: 'Hi, I would like to know more about SIP investment options for long-term wealth creation. Can you suggest some good equity funds?',
        timestamp: '2024-03-20T10:30:00',
        status: 'unread',
        priority: 'medium',
        type: 'inquiry'
      },
      {
        id: '2',
        clientId: '2',
        clientName: 'Priya Sharma',
        subject: 'Portfolio rebalancing request',
        content: 'I want to rebalance my portfolio as my risk appetite has changed. Please help me with the process.',
        timestamp: '2024-03-20T09:15:00',
        status: 'read',
        priority: 'high',
        type: 'request'
      },
      {
        id: '3',
        clientId: '3',
        clientName: 'Amit Patel',
        subject: 'Tax saving fund recommendations',
        content: 'Looking for ELSS fund recommendations for tax saving under 80C. What are the best options available?',
        timestamp: '2024-03-19T16:45:00',
        status: 'replied',
        priority: 'medium',
        type: 'inquiry'
      },
      {
        id: '4',
        clientId: '1',
        clientName: 'Rajesh Kumar',
        subject: 'Issue with online transaction',
        content: 'I am facing issues while making online transactions. The payment gateway is not working properly.',
        timestamp: '2024-03-19T14:20:00',
        status: 'unread',
        priority: 'high',
        type: 'complaint'
      },
      {
        id: '5',
        clientId: '4',
        clientName: 'Sunita Reddy',
        subject: 'Feedback on service quality',
        content: 'I am very satisfied with the investment advisory services. The recommendations have been excellent.',
        timestamp: '2024-03-18T11:30:00',
        status: 'read',
        priority: 'low',
        type: 'feedback'
      },
      {
        id: '6',
        clientId: '2',
        clientName: 'Priya Sharma',
        subject: 'Monthly portfolio report request',
        content: 'Can you please send me the detailed monthly portfolio report for February 2024?',
        timestamp: '2024-03-18T08:45:00',
        status: 'replied',
        priority: 'low',
        type: 'request'
      }
    ];

    setClients(demoClients);
    setMessages(demoMessages);

    // Calculate stats
    const unreadCount = demoMessages.filter(m => m.status === 'unread').length;
    setStats({
      totalMessages: demoMessages.length,
      unreadMessages: unreadCount,
      avgResponseTime: '2.5h',
      clientSatisfaction: 4.7
    });
  }, []);

  const getFilteredMessages = () => {
    return messages.filter(message => {
      const matchesStatus = filters.status === 'all' || message.status === filters.status;
      const matchesPriority = filters.priority === 'all' || message.priority === filters.priority;
      const matchesType = filters.type === 'all' || message.type === filters.type;
      const matchesSearch = message.subject.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        message.clientName.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        message.content.toLowerCase().includes(filters.searchTerm.toLowerCase());
      
      return matchesStatus && matchesPriority && matchesType && matchesSearch;
    });
  };

  const handleSendMessage = () => {
    if (newMessage.clientId && newMessage.subject && newMessage.content) {
      const client = clients.find(c => c.id === newMessage.clientId);
      const message: Message = {
        id: (messages.length + 1).toString(),
        clientId: newMessage.clientId,
        clientName: client?.name || 'Unknown',
        subject: newMessage.subject,
        content: newMessage.content,
        timestamp: new Date().toISOString(),
        status: 'read',
        priority: newMessage.priority,
        type: 'inquiry'
      };
      setMessages([message, ...messages]);
      setNewMessage({ clientId: '', subject: '', content: '', priority: 'medium' });
      setShowComposeModal(false);
    }
  };

  const handleReply = () => {
    if (selectedMessage && replyContent) {
      setMessages(messages.map(msg => 
        msg.id === selectedMessage.id ? { ...msg, status: 'replied' as const } : msg
      ));
      setReplyContent('');
      setSelectedMessage(null);
    }
  };

  const markAsRead = (messageId: string) => {
    setMessages(messages.map(msg => 
      msg.id === messageId ? { ...msg, status: 'read' as const } : msg
    ));
  };

  const getPriorityBadgeClass = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-danger';
      case 'medium': return 'bg-warning';
      case 'low': return 'bg-success';
      default: return 'bg-secondary';
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'unread': return 'bg-primary';
      case 'read': return 'bg-info';
      case 'replied': return 'bg-success';
      default: return 'bg-secondary';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'inquiry': return 'fas fa-question-circle';
      case 'complaint': return 'fas fa-exclamation-triangle';
      case 'request': return 'fas fa-hand-paper';
      case 'feedback': return 'fas fa-star';
      default: return 'fas fa-envelope';
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">
          <i className="fas fa-comments text-primary me-2"></i>
          Communication Hub
        </h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowComposeModal(true)}
        >
          <i className="fas fa-plus me-2"></i>Compose Message
        </button>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card bg-gradient-primary text-white">
            <div className="card-body text-center">
              <h3>{stats.totalMessages}</h3>
              <p className="mb-0">Total Messages</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-gradient-warning text-white">
            <div className="card-body text-center">
              <h3>{stats.unreadMessages}</h3>
              <p className="mb-0">Unread Messages</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-gradient-info text-white">
            <div className="card-body text-center">
              <h3>{stats.avgResponseTime}</h3>
              <p className="mb-0">Avg Response Time</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-gradient-success text-white">
            <div className="card-body text-center">
              <h3>{stats.clientSatisfaction}/5</h3>
              <p className="mb-0">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'inbox' ? 'active' : ''}`}
            onClick={() => setActiveTab('inbox')}
          >
            <i className="fas fa-inbox me-2"></i>Inbox ({messages.length})
          </button>
        </li>
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'clients' ? 'active' : ''}`}
            onClick={() => setActiveTab('clients')}
          >
            <i className="fas fa-users me-2"></i>Clients ({clients.length})
          </button>
        </li>
      </ul>

      {activeTab === 'inbox' && (
        <>
          {/* Filters */}
          <div className="row mb-4">
            <div className="col-md-2">
              <select 
                className="form-select"
                value={filters.status}
                onChange={(e) => setFilters({...filters, status: e.target.value})}
              >
                <option value="all">All Status</option>
                <option value="unread">Unread</option>
                <option value="read">Read</option>
                <option value="replied">Replied</option>
              </select>
            </div>
            <div className="col-md-2">
              <select 
                className="form-select"
                value={filters.priority}
                onChange={(e) => setFilters({...filters, priority: e.target.value})}
              >
                <option value="all">All Priority</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
            <div className="col-md-2">
              <select 
                className="form-select"
                value={filters.type}
                onChange={(e) => setFilters({...filters, type: e.target.value})}
              >
                <option value="all">All Types</option>
                <option value="inquiry">Inquiry</option>
                <option value="complaint">Complaint</option>
                <option value="request">Request</option>
                <option value="feedback">Feedback</option>
              </select>
            </div>
            <div className="col-md-6">
              <input 
                type="text"
                className="form-control"
                placeholder="Search messages..."
                value={filters.searchTerm}
                onChange={(e) => setFilters({...filters, searchTerm: e.target.value})}
              />
            </div>
          </div>

          {/* Messages List */}
          <div className="row">
            <div className="col-md-8">
              <div className="card">
                <div className="card-body p-0">
                  <div className="table-responsive">
                    <table className="table table-hover mb-0 communication-table" style={{ minWidth: '800px' }}>
                      <thead className="table-light">
                        <tr>
                          <th style={{ width: '35%' }}>Message</th>
                          <th style={{ width: '12%' }}>Type</th>
                          <th style={{ width: '12%' }}>Priority</th>
                          <th style={{ width: '12%' }}>Status</th>
                          <th style={{ width: '14%' }}>Time</th>
                          <th style={{ width: '15%' }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {getFilteredMessages().map(message => (
                          <tr key={message.id} className={message.status === 'unread' ? 'table-warning' : ''}>
                            <td>
                              <div className="d-flex align-items-center">
                                <i className={`${getTypeIcon(message.type)} text-primary me-2 flex-shrink-0`}></i>
                                <div className="flex-grow-1 min-width-0">
                                  <div className="fw-bold text-truncate" title={message.subject}>
                                    {message.subject}
                                  </div>
                                  <small className="text-muted text-truncate d-block" title={`From: ${message.clientName}`}>
                                    From: {message.clientName}
                                  </small>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span className="badge bg-light text-dark">{message.type}</span>
                            </td>
                            <td>
                              <span className={`badge ${getPriorityBadgeClass(message.priority)}`}>
                                {message.priority}
                              </span>
                            </td>
                            <td>
                              <span className={`badge ${getStatusBadgeClass(message.status)}`}>
                                {message.status}
                              </span>
                            </td>
                            <td>
                              <small>{new Date(message.timestamp).toLocaleString()}</small>
                            </td>
                            <td>
                              <div className="btn-group btn-group-sm">
                                <button 
                                  className="btn btn-outline-primary"
                                  onClick={() => {
                                    setSelectedMessage(message);
                                    if (message.status === 'unread') {
                                      markAsRead(message.id);
                                    }
                                  }}
                                >
                                  <i className="fas fa-eye"></i>
                                </button>
                                <button 
                                  className="btn btn-outline-success"
                                  onClick={() => {
                                    setSelectedMessage(message);
                                    setReplyContent('');
                                  }}
                                >
                                  <i className="fas fa-reply"></i>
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

            <div className="col-md-4">
              {selectedMessage && (
                <div className="card">
                  <div className="card-header">
                    <h6 className="mb-0">Message Details</h6>
                  </div>
                  <div className="card-body">
                    <div className="mb-3">
                      <strong>Subject:</strong> {selectedMessage.subject}<br/>
                      <strong>From:</strong> {selectedMessage.clientName}<br/>
                      <strong>Time:</strong> {new Date(selectedMessage.timestamp).toLocaleString()}<br/>
                      <strong>Priority:</strong> 
                      <span className={`badge ${getPriorityBadgeClass(selectedMessage.priority)} ms-1`}>
                        {selectedMessage.priority}
                      </span>
                    </div>
                    <div className="mb-3">
                      <strong>Message:</strong>
                      <p className="mt-2 p-2 bg-light rounded">{selectedMessage.content}</p>
                    </div>
                    <div className="mb-3">
                      <label className="form-label"><strong>Reply:</strong></label>
                      <textarea 
                        className="form-control"
                        rows={4}
                        value={replyContent}
                        onChange={(e) => setReplyContent(e.target.value)}
                        placeholder="Type your reply here..."
                      ></textarea>
                    </div>
                    <button 
                      className="btn btn-primary w-100"
                      onClick={handleReply}
                      disabled={!replyContent}
                    >
                      <i className="fas fa-paper-plane me-2"></i>Send Reply
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {activeTab === 'clients' && (
        <div className="card">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0 communication-table" style={{ minWidth: '900px' }}>
                <thead className="table-light">
                  <tr>
                    <th style={{ width: '25%' }}>Client Name</th>
                    <th style={{ width: '25%' }}>Email</th>
                    <th style={{ width: '15%' }}>Phone</th>
                    <th style={{ width: '10%' }}>Status</th>
                    <th style={{ width: '12%' }}>Last Contact</th>
                    <th style={{ width: '13%' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {clients.map(client => (
                    <tr key={client.id}>
                      <td>
                        <div className="fw-bold">{client.name}</div>
                      </td>
                      <td>{client.email}</td>
                      <td>{client.phone}</td>
                      <td>
                        <span className={`badge ${client.status === 'active' ? 'bg-success' : 'bg-secondary'}`}>
                          {client.status}
                        </span>
                      </td>
                      <td>{client.lastContact}</td>
                      <td>
                        <button 
                          className="btn btn-outline-primary btn-sm"
                          onClick={() => {
                            setNewMessage({...newMessage, clientId: client.id});
                            setShowComposeModal(true);
                          }}
                        >
                          <i className="fas fa-envelope me-1"></i>Message
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Compose Message Modal */}
      {showComposeModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Compose Message</h5>
                <button 
                  className="btn-close"
                  onClick={() => setShowComposeModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Client</label>
                      <select 
                        className="form-select"
                        value={newMessage.clientId}
                        onChange={(e) => setNewMessage({...newMessage, clientId: e.target.value})}
                      >
                        <option value="">Select Client</option>
                        {clients.map(client => (
                          <option key={client.id} value={client.id}>{client.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Priority</label>
                      <select 
                        className="form-select"
                        value={newMessage.priority}
                        onChange={(e) => setNewMessage({...newMessage, priority: e.target.value as Message['priority']})}
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label">Subject</label>
                  <input 
                    type="text"
                    className="form-control"
                    value={newMessage.subject}
                    onChange={(e) => setNewMessage({...newMessage, subject: e.target.value})}
                    placeholder="Enter message subject"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea 
                    className="form-control"
                    rows={6}
                    value={newMessage.content}
                    onChange={(e) => setNewMessage({...newMessage, content: e.target.value})}
                    placeholder="Type your message here..."
                  ></textarea>
                </div>
              </div>
              <div className="modal-footer">
                <button 
                  className="btn btn-secondary"
                  onClick={() => setShowComposeModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={handleSendMessage}
                >
                  <i className="fas fa-paper-plane me-2"></i>Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommunicationPage;