import React, { useState, useEffect } from 'react';

interface Transaction {
  id: string;
  date: string;
  type: 'purchase' | 'redemption' | 'sip' | 'dividend' | 'switch';
  fundName: string;
  amount: number;
  units: number;
  nav: number;
  status: 'completed' | 'pending' | 'failed';
  folioNumber: string;
  orderNumber: string;
  category: 'equity' | 'debt' | 'hybrid' | 'elss';
  taxImplication?: number;
}

const TransactionManagementPage: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>([]);
  const [filters, setFilters] = useState({
    type: 'all',
    status: 'all',
    category: 'all',
    dateRange: 'all',
    fundName: ''
  });
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    // Load demo transactions
    const demoTransactions: Transaction[] = [
      {
        id: '1',
        date: '2024-01-15',
        type: 'sip',
        fundName: 'HDFC Top 100 Fund',
        amount: 5000,
        units: 45.23,
        nav: 110.52,
        status: 'completed',
        folioNumber: 'HDC123456789',
        orderNumber: 'ORD001',
        category: 'equity'
      },
      {
        id: '2',
        date: '2024-01-20',
        type: 'purchase',
        fundName: 'SBI Bluechip Fund',
        amount: 25000,
        units: 412.34,
        nav: 60.62,
        status: 'completed',
        folioNumber: 'SBI987654321',
        orderNumber: 'ORD002',
        category: 'equity'
      },
      {
        id: '3',
        date: '2024-01-25',
        type: 'dividend',
        fundName: 'ICICI Prudential Balanced Advantage Fund',
        amount: 1250,
        units: 0,
        nav: 45.30,
        status: 'completed',
        folioNumber: 'ICI456789123',
        orderNumber: 'DIV001',
        category: 'hybrid'
      },
      {
        id: '4',
        date: '2024-02-01',
        type: 'redemption',
        fundName: 'Axis Long Term Equity Fund',
        amount: 15000,
        units: -125.45,
        nav: 119.58,
        status: 'completed',
        folioNumber: 'AXS789123456',
        orderNumber: 'ORD003',
        category: 'elss',
        taxImplication: 1500
      },
      {
        id: '5',
        date: '2024-02-05',
        type: 'sip',
        fundName: 'Mirae Asset Large Cap Fund',
        amount: 3000,
        units: 38.76,
        nav: 77.42,
        status: 'pending',
        folioNumber: 'MIR321654987',
        orderNumber: 'ORD004',
        category: 'equity'
      },
      {
        id: '6',
        date: '2024-02-10',
        type: 'switch',
        fundName: 'Kotak Small Cap Fund → HDFC Mid-Cap Opportunities Fund',
        amount: 20000,
        units: 0,
        nav: 0,
        status: 'completed',
        folioNumber: 'KOT654987321',
        orderNumber: 'SWT001',
        category: 'equity'
      }
    ];
    setTransactions(demoTransactions);
    setFilteredTransactions(demoTransactions);
  }, []);

  useEffect(() => {
    let filtered = transactions;

    // Apply filters
    if (filters.type !== 'all') {
      filtered = filtered.filter(t => t.type === filters.type);
    }
    if (filters.status !== 'all') {
      filtered = filtered.filter(t => t.status === filters.status);
    }
    if (filters.category !== 'all') {
      filtered = filtered.filter(t => t.category === filters.category);
    }
    if (filters.fundName) {
      filtered = filtered.filter(t => 
        t.fundName.toLowerCase().includes(filters.fundName.toLowerCase())
      );
    }
    if (filters.dateRange !== 'all') {
      const now = new Date();
      const filterDate = new Date();
      
      switch (filters.dateRange) {
        case '7days':
          filterDate.setDate(now.getDate() - 7);
          break;
        case '30days':
          filterDate.setDate(now.getDate() - 30);
          break;
        case '90days':
          filterDate.setDate(now.getDate() - 90);
          break;
        case '1year':
          filterDate.setFullYear(now.getFullYear() - 1);
          break;
      }
      
      filtered = filtered.filter(t => new Date(t.date) >= filterDate);
    }

    setFilteredTransactions(filtered);
  }, [filters, transactions]);

  const getTransactionIcon = (type: string) => {
    const icons = {
      purchase: '💰',
      redemption: '💸',
      sip: '📈',
      dividend: '💎',
      switch: '🔄'
    };
    return icons[type as keyof typeof icons] || '📊';
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      completed: 'bg-success',
      pending: 'bg-warning',
      failed: 'bg-danger'
    };
    return badges[status as keyof typeof badges] || 'bg-secondary';
  };

  const getTotalStats = () => {
    const totalInvestment = filteredTransactions
      .filter(t => ['purchase', 'sip'].includes(t.type))
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalRedemption = filteredTransactions
      .filter(t => t.type === 'redemption')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const totalDividend = filteredTransactions
      .filter(t => t.type === 'dividend')
      .reduce((sum, t) => sum + t.amount, 0);

    return { totalInvestment, totalRedemption, totalDividend };
  };

  const stats = getTotalStats();

  const exportTransactions = () => {
    const csvContent = [
      ['Date', 'Type', 'Fund Name', 'Amount', 'Units', 'NAV', 'Status', 'Folio Number', 'Order Number'].join(','),
      ...filteredTransactions.map(t => [
        t.date,
        t.type,
        t.fundName,
        t.amount,
        t.units,
        t.nav,
        t.status,
        t.folioNumber,
        t.orderNumber
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'transactions.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="transaction-management">
      <div className="container-fluid p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">Transaction Management</h2>
          <div className="d-flex gap-2">
            <button 
              className="btn btn-outline-primary"
              onClick={() => setShowFilters(!showFilters)}
            >
              <i className="fas fa-filter me-2"></i>Filters
            </button>
            <button 
              className="btn btn-success"
              onClick={exportTransactions}
            >
              <i className="fas fa-download me-2"></i>Export
            </button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="card bg-primary text-white">
              <div className="card-body">
                <h6>Total Transactions</h6>
                <h4>{filteredTransactions.length}</h4>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-success text-white">
              <div className="card-body">
                <h6>Total Investment</h6>
                <h4>₹{stats.totalInvestment.toLocaleString()}</h4>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-warning text-white">
              <div className="card-body">
                <h6>Total Redemption</h6>
                <h4>₹{stats.totalRedemption.toLocaleString()}</h4>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-info text-white">
              <div className="card-body">
                <h6>Total Dividend</h6>
                <h4>₹{stats.totalDividend.toLocaleString()}</h4>
              </div>
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="card mb-4">
            <div className="card-body">
              <div className="row">
                <div className="col-md-2">
                  <label className="form-label">Transaction Type</label>
                  <select 
                    className="form-select"
                    value={filters.type}
                    onChange={(e) => setFilters({...filters, type: e.target.value})}
                  >
                    <option value="all">All Types</option>
                    <option value="purchase">Purchase</option>
                    <option value="redemption">Redemption</option>
                    <option value="sip">SIP</option>
                    <option value="dividend">Dividend</option>
                    <option value="switch">Switch</option>
                  </select>
                </div>
                <div className="col-md-2">
                  <label className="form-label">Status</label>
                  <select 
                    className="form-select"
                    value={filters.status}
                    onChange={(e) => setFilters({...filters, status: e.target.value})}
                  >
                    <option value="all">All Status</option>
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                    <option value="failed">Failed</option>
                  </select>
                </div>
                <div className="col-md-2">
                  <label className="form-label">Category</label>
                  <select 
                    className="form-select"
                    value={filters.category}
                    onChange={(e) => setFilters({...filters, category: e.target.value})}
                  >
                    <option value="all">All Categories</option>
                    <option value="equity">Equity</option>
                    <option value="debt">Debt</option>
                    <option value="hybrid">Hybrid</option>
                    <option value="elss">ELSS</option>
                  </select>
                </div>
                <div className="col-md-2">
                  <label className="form-label">Date Range</label>
                  <select 
                    className="form-select"
                    value={filters.dateRange}
                    onChange={(e) => setFilters({...filters, dateRange: e.target.value})}
                  >
                    <option value="all">All Time</option>
                    <option value="7days">Last 7 Days</option>
                    <option value="30days">Last 30 Days</option>
                    <option value="90days">Last 90 Days</option>
                    <option value="1year">Last 1 Year</option>
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label">Fund Name</label>
                  <input 
                    type="text"
                    className="form-control"
                    placeholder="Search by fund name..."
                    value={filters.fundName}
                    onChange={(e) => setFilters({...filters, fundName: e.target.value})}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Transactions Table */}
        <div className="card">
          <div className="card-header">
            <h5>Transaction History</h5>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0" style={{ minWidth: '900px' }}>
                <thead className="table-light">
                  <tr>
                    <th style={{ width: '12%' }}>Date</th>
                    <th style={{ width: '10%' }}>Type</th>
                    <th style={{ width: '25%' }}>Fund Name</th>
                    <th style={{ width: '12%' }}>Amount</th>
                    <th style={{ width: '10%' }}>Units</th>
                    <th style={{ width: '10%' }}>NAV</th>
                    <th style={{ width: '10%' }}>Status</th>
                    <th style={{ width: '11%' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map(transaction => (
                    <tr key={transaction.id}>
                      <td>{new Date(transaction.date).toLocaleDateString()}</td>
                      <td>
                        <span className="d-flex align-items-center">
                          <span className="me-2">{getTransactionIcon(transaction.type)}</span>
                          {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                        </span>
                      </td>
                      <td>
                        <div>
                          <div className="fw-bold">{transaction.fundName}</div>
                          <small className="text-muted">{transaction.folioNumber}</small>
                        </div>
                      </td>
                      <td>
                        <span className={transaction.type === 'redemption' ? 'text-danger' : 'text-success'}>
                          {transaction.type === 'redemption' ? '-' : '+'}₹{transaction.amount.toLocaleString()}
                        </span>
                      </td>
                      <td>
                        {transaction.units !== 0 ? (
                          <span className={transaction.units > 0 ? 'text-success' : 'text-danger'}>
                            {transaction.units > 0 ? '+' : ''}{transaction.units.toFixed(2)}
                          </span>
                        ) : '-'}
                      </td>
                      <td>
                        {transaction.nav > 0 ? `₹${transaction.nav.toFixed(2)}` : '-'}
                      </td>
                      <td>
                        <span className={`badge ${getStatusBadge(transaction.status)}`}>
                          {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                        </span>
                      </td>
                      <td>
                        <button 
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => setSelectedTransaction(transaction)}
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Transaction Details Modal */}
        {selectedTransaction && (
          <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">
                    {getTransactionIcon(selectedTransaction.type)} Transaction Details
                  </h5>
                  <button 
                    className="btn-close"
                    onClick={() => setSelectedTransaction(null)}
                  ></button>
                </div>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-6">
                      <table className="table table-borderless">
                        <tbody>
                          <tr>
                            <td><strong>Order Number:</strong></td>
                            <td>{selectedTransaction.orderNumber}</td>
                          </tr>
                          <tr>
                            <td><strong>Date:</strong></td>
                            <td>{new Date(selectedTransaction.date).toLocaleDateString()}</td>
                          </tr>
                          <tr>
                            <td><strong>Type:</strong></td>
                            <td>
                              <span className="d-flex align-items-center">
                                <span className="me-2">{getTransactionIcon(selectedTransaction.type)}</span>
                                {selectedTransaction.type.charAt(0).toUpperCase() + selectedTransaction.type.slice(1)}
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td><strong>Fund Name:</strong></td>
                            <td>{selectedTransaction.fundName}</td>
                          </tr>
                          <tr>
                            <td><strong>Category:</strong></td>
                            <td>
                              <span className="badge bg-secondary">
                                {selectedTransaction.category.toUpperCase()}
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="col-md-6">
                      <table className="table table-borderless">
                        <tbody>
                          <tr>
                            <td><strong>Folio Number:</strong></td>
                            <td>{selectedTransaction.folioNumber}</td>
                          </tr>
                          <tr>
                            <td><strong>Amount:</strong></td>
                            <td>
                              <span className={selectedTransaction.type === 'redemption' ? 'text-danger' : 'text-success'}>
                                ₹{selectedTransaction.amount.toLocaleString()}
                              </span>
                            </td>
                          </tr>
                          <tr>
                            <td><strong>Units:</strong></td>
                            <td>
                              {selectedTransaction.units !== 0 ? (
                                <span className={selectedTransaction.units > 0 ? 'text-success' : 'text-danger'}>
                                  {selectedTransaction.units.toFixed(4)}
                                </span>
                              ) : '-'}
                            </td>
                          </tr>
                          <tr>
                            <td><strong>NAV:</strong></td>
                            <td>
                              {selectedTransaction.nav > 0 ? `₹${selectedTransaction.nav.toFixed(4)}` : '-'}
                            </td>
                          </tr>
                          <tr>
                            <td><strong>Status:</strong></td>
                            <td>
                              <span className={`badge ${getStatusBadge(selectedTransaction.status)}`}>
                                {selectedTransaction.status.charAt(0).toUpperCase() + selectedTransaction.status.slice(1)}
                              </span>
                            </td>
                          </tr>
                          {selectedTransaction.taxImplication && (
                            <tr>
                              <td><strong>Tax Implication:</strong></td>
                              <td className="text-warning">₹{selectedTransaction.taxImplication.toLocaleString()}</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button className="btn btn-outline-primary">Download Receipt</button>
                  <button className="btn btn-primary">Print Statement</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionManagementPage;