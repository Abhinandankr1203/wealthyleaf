import React, { useState } from 'react';

interface ModelPortfolio {
  id: string;
  name: string;
  description: string;
  riskLevel: 'Conservative' | 'Moderate' | 'Aggressive';
  expectedReturn: number;
  funds: {
    name: string;
    allocation: number;
    category: string;
  }[];
  totalClients: number;
  performance: number;
  createdDate: string;
}

const ModelPortfoliosPage: React.FC = () => {
  const [portfolios] = useState<ModelPortfolio[]>([
    {
      id: '1',
      name: 'Conservative Growth Portfolio',
      description: 'Low-risk portfolio focused on capital preservation with steady growth',
      riskLevel: 'Conservative',
      expectedReturn: 10,
      funds: [
        { name: 'HDFC Liquid Fund', allocation: 30, category: 'Liquid' },
        { name: 'ICICI Prudential Corporate Bond Fund', allocation: 40, category: 'Debt' },
        { name: 'Axis Bluechip Fund', allocation: 30, category: 'Large Cap' }
      ],
      totalClients: 15,
      performance: 9.8,
      createdDate: '2024-01-15'
    },
    {
      id: '2',
      name: 'Balanced Growth Portfolio',
      description: 'Moderate risk portfolio with balanced equity and debt allocation',
      riskLevel: 'Moderate',
      expectedReturn: 14,
      funds: [
        { name: 'Axis Bluechip Fund', allocation: 40, category: 'Large Cap' },
        { name: 'Mirae Asset Mid Cap Fund', allocation: 25, category: 'Mid Cap' },
        { name: 'ICICI Prudential Corporate Bond Fund', allocation: 25, category: 'Debt' },
        { name: 'HDFC Hybrid Equity Fund', allocation: 10, category: 'Hybrid' }
      ],
      totalClients: 28,
      performance: 13.5,
      createdDate: '2024-02-10'
    },
    {
      id: '3',
      name: 'Aggressive Growth Portfolio',
      description: 'High-risk, high-return portfolio for aggressive investors',
      riskLevel: 'Aggressive',
      expectedReturn: 18,
      funds: [
        { name: 'Parag Parikh Flexi Cap Fund', allocation: 35, category: 'Flexi Cap' },
        { name: 'HDFC Small Cap Fund', allocation: 30, category: 'Small Cap' },
        { name: 'Mirae Asset Mid Cap Fund', allocation: 25, category: 'Mid Cap' },
        { name: 'Axis Bluechip Fund', allocation: 10, category: 'Large Cap' }
      ],
      totalClients: 12,
      performance: 17.2,
      createdDate: '2024-03-05'
    }
  ]);

  const [selectedPortfolio, setSelectedPortfolio] = useState<ModelPortfolio | null>(null);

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

  const getPerformanceColor = (performance: number, expected: number) => {
    if (performance >= expected) return 'text-success';
    if (performance >= expected * 0.8) return 'text-warning';
    return 'text-danger';
  };

  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">
          <i className="fas fa-chart-pie text-primary me-2"></i>
          Model Portfolios
        </h1>
        <div className="btn-group">
          <button className="btn btn-primary-modern">
            <i className="fas fa-plus me-2"></i>Create Portfolio
          </button>
          <button className="btn btn-outline-primary">
            <i className="fas fa-copy me-2"></i>Clone Existing
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">{portfolios.length}</div>
            <div className="metric-label">Active Portfolios</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">{portfolios.reduce((sum, p) => sum + p.totalClients, 0)}</div>
            <div className="metric-label">Total Clients</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">{(portfolios.reduce((sum, p) => sum + p.performance, 0) / portfolios.length).toFixed(1)}%</div>
            <div className="metric-label">Avg Performance</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">{portfolios.filter(p => p.performance >= p.expectedReturn).length}</div>
            <div className="metric-label">Outperforming</div>
          </div>
        </div>
      </div>

      {/* Portfolio Cards */}
      <div className="row">
        {portfolios.map((portfolio) => (
          <div key={portfolio.id} className="col-md-6 col-lg-4 mb-4">
            <div className="enhanced-card h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h6 className="card-title fw-bold mb-1">{portfolio.name}</h6>
                    <span className={`status-badge ${getRiskBadgeClass(portfolio.riskLevel)}`}>
                      {portfolio.riskLevel}
                    </span>
                  </div>
                  <div className="text-end">
                    <div className="fw-bold">{portfolio.totalClients}</div>
                    <small className="text-muted">Clients</small>
                  </div>
                </div>

                <p className="card-text text-muted small mb-3">{portfolio.description}</p>

                <div className="row text-center mb-3">
                  <div className="col-6">
                    <div className="fw-bold text-primary">{portfolio.expectedReturn}%</div>
                    <small className="text-muted">Expected</small>
                  </div>
                  <div className="col-6">
                    <div className={`fw-bold ${getPerformanceColor(portfolio.performance, portfolio.expectedReturn)}`}>
                      {portfolio.performance}%
                    </div>
                    <small className="text-muted">Actual</small>
                  </div>
                </div>

                <div className="mb-3">
                  <h6 className="small fw-bold mb-2">Fund Allocation:</h6>
                  {portfolio.funds.slice(0, 3).map((fund, index) => (
                    <div key={index} className="d-flex justify-content-between small mb-1">
                      <span>{fund.name}</span>
                      <span className="fw-bold">{fund.allocation}%</span>
                    </div>
                  ))}
                  {portfolio.funds.length > 3 && (
                    <small className="text-muted">+{portfolio.funds.length - 3} more funds</small>
                  )}
                </div>

                <div className="d-grid gap-2">
                  <button 
                    className="btn btn-primary-modern btn-sm"
                    onClick={() => setSelectedPortfolio(portfolio)}
                  >
                    <i className="fas fa-eye me-2"></i>View Details
                  </button>
                  <div className="btn-group btn-group-sm">
                    <button className="btn btn-outline-secondary">
                      <i className="fas fa-edit me-1"></i>Edit
                    </button>
                    <button className="btn btn-outline-success">
                      <i className="fas fa-share me-1"></i>Assign
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Portfolio Detail Modal */}
      {selectedPortfolio && (
        <div className="modal show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  <i className="fas fa-chart-pie text-primary me-2"></i>
                  {selectedPortfolio.name}
                </h5>
                <button 
                  type="button" 
                  className="btn-close"
                  onClick={() => setSelectedPortfolio(null)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row mb-4">
                  <div className="col-md-6">
                    <h6>Portfolio Information</h6>
                    <p><strong>Risk Level:</strong> 
                      <span className={`status-badge ms-2 ${getRiskBadgeClass(selectedPortfolio.riskLevel)}`}>
                        {selectedPortfolio.riskLevel}
                      </span>
                    </p>
                    <p><strong>Expected Return:</strong> {selectedPortfolio.expectedReturn}%</p>
                    <p><strong>Actual Performance:</strong> 
                      <span className={`fw-bold ms-2 ${getPerformanceColor(selectedPortfolio.performance, selectedPortfolio.expectedReturn)}`}>
                        {selectedPortfolio.performance}%
                      </span>
                    </p>
                    <p><strong>Total Clients:</strong> {selectedPortfolio.totalClients}</p>
                    <p><strong>Created:</strong> {new Date(selectedPortfolio.createdDate).toLocaleDateString()}</p>
                  </div>
                  <div className="col-md-6">
                    <h6>Description</h6>
                    <p className="text-muted">{selectedPortfolio.description}</p>
                  </div>
                </div>
                
                <h6>Fund Allocation</h6>
                <div className="table-responsive">
                  <table className="table table-sm">
                    <thead>
                      <tr>
                        <th>Fund Name</th>
                        <th>Category</th>
                        <th>Allocation</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedPortfolio.funds.map((fund, index) => (
                        <tr key={index}>
                          <td>{fund.name}</td>
                          <td><span className="badge bg-secondary">{fund.category}</span></td>
                          <td className="fw-bold">{fund.allocation}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="row mt-4">
                  <div className="col-md-4">
                    <button className="btn btn-primary-modern w-100 mb-2">
                      <i className="fas fa-users me-2"></i>Assign to Clients
                    </button>
                  </div>
                  <div className="col-md-4">
                    <button className="btn btn-outline-success w-100 mb-2">
                      <i className="fas fa-edit me-2"></i>Edit Portfolio
                    </button>
                  </div>
                  <div className="col-md-4">
                    <button className="btn btn-outline-info w-100 mb-2">
                      <i className="fas fa-copy me-2"></i>Clone Portfolio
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
            <i className="fas fa-magic fa-3x text-primary mb-3"></i>
            <h6>Portfolio Builder</h6>
            <p className="text-muted">Create custom portfolios with AI assistance</p>
            <button className="btn btn-outline-primary">Build Portfolio</button>
          </div>
        </div>
        <div className="col-md-4">
          <div className="enhanced-card p-4 text-center">
            <i className="fas fa-chart-line fa-3x text-success mb-3"></i>
            <h6>Performance Analysis</h6>
            <p className="text-muted">Analyze portfolio performance and optimize</p>
            <button className="btn btn-outline-success">Analyze</button>
          </div>
        </div>
        <div className="col-md-4">
          <div className="enhanced-card p-4 text-center">
            <i className="fas fa-balance-scale fa-3x text-info mb-3"></i>
            <h6>Rebalancing Tool</h6>
            <p className="text-muted">Automatically rebalance client portfolios</p>
            <button className="btn btn-outline-info">Rebalance</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelPortfoliosPage;