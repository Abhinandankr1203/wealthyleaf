import React, { useState, useEffect } from 'react';

interface PortfolioAnalytics {
  clientId: string;
  clientName: string;
  totalAUM: number;
  totalInvestment: number;
  currentValue: number;
  unrealizedGains: number;
  realizedGains: number;
  xirr: number;
  sharpeRatio: number;
  volatility: number;
  maxDrawdown: number;
  assetAllocation: AssetAllocation[];
  topHoldings: Holding[];
  performanceMetrics: PerformanceMetric[];
}

interface AssetAllocation {
  category: string;
  percentage: number;
  amount: number;
  color: string;
}

interface Holding {
  fundName: string;
  amount: number;
  percentage: number;
  returns: number;
  riskLevel: 'low' | 'medium' | 'high';
}

interface PerformanceMetric {
  period: string;
  returns: number;
  benchmark: number;
  alpha: number;
  beta: number;
}

const BrokerPortfolioAnalytics: React.FC = () => {
  const [selectedClient, setSelectedClient] = useState<string>('all');
  const [analyticsData, setAnalyticsData] = useState<PortfolioAnalytics[]>([]);
  const [timeframe, setTimeframe] = useState('1Y');
  const [viewMode, setViewMode] = useState<'summary' | 'detailed' | 'comparison'>('summary');

  useEffect(() => {
    // Load demo analytics data
    const demoData: PortfolioAnalytics[] = [
      {
        clientId: '1',
        clientName: 'Rajesh Kumar',
        totalAUM: 2500000,
        totalInvestment: 2200000,
        currentValue: 2650000,
        unrealizedGains: 450000,
        realizedGains: 150000,
        xirr: 18.5,
        sharpeRatio: 1.25,
        volatility: 16.8,
        maxDrawdown: -12.5,
        assetAllocation: [
          { category: 'Large Cap Equity', percentage: 40, amount: 1000000, color: '#00d4aa' },
          { category: 'Mid Cap Equity', percentage: 25, amount: 625000, color: '#51cf66' },
          { category: 'Small Cap Equity', percentage: 15, amount: 375000, color: '#ffd43b' },
          { category: 'Debt Funds', percentage: 15, amount: 375000, color: '#339af0' },
          { category: 'ELSS', percentage: 5, amount: 125000, color: '#ff6b6b' }
        ],
        topHoldings: [
          { fundName: 'HDFC Top 100 Fund', amount: 500000, percentage: 20, returns: 22.5, riskLevel: 'medium' },
          { fundName: 'SBI Bluechip Fund', amount: 400000, percentage: 16, returns: 19.8, riskLevel: 'medium' },
          { fundName: 'Axis Midcap Fund', amount: 350000, percentage: 14, returns: 28.2, riskLevel: 'high' },
          { fundName: 'ICICI Prudential Balanced', amount: 300000, percentage: 12, returns: 15.6, riskLevel: 'low' }
        ],
        performanceMetrics: [
          { period: '1M', returns: 2.5, benchmark: 1.8, alpha: 0.7, beta: 0.95 },
          { period: '3M', returns: 8.2, benchmark: 6.5, alpha: 1.7, beta: 0.98 },
          { period: '6M', returns: 15.8, benchmark: 12.3, alpha: 3.5, beta: 1.02 },
          { period: '1Y', returns: 18.5, benchmark: 14.2, alpha: 4.3, beta: 1.05 }
        ]
      },
      {
        clientId: '2',
        clientName: 'Priya Sharma',
        totalAUM: 850000,
        totalInvestment: 780000,
        currentValue: 890000,
        unrealizedGains: 110000,
        realizedGains: 45000,
        xirr: 14.2,
        sharpeRatio: 1.15,
        volatility: 12.5,
        maxDrawdown: -8.2,
        assetAllocation: [
          { category: 'Large Cap Equity', percentage: 50, amount: 425000, color: '#00d4aa' },
          { category: 'Debt Funds', percentage: 30, amount: 255000, color: '#339af0' },
          { category: 'ELSS', percentage: 15, amount: 127500, color: '#ff6b6b' },
          { category: 'Gold ETF', percentage: 5, amount: 42500, color: '#ffd43b' }
        ],
        topHoldings: [
          { fundName: 'SBI Bluechip Fund', amount: 250000, percentage: 28, returns: 16.5, riskLevel: 'medium' },
          { fundName: 'HDFC Corporate Bond', amount: 200000, percentage: 22, returns: 8.9, riskLevel: 'low' },
          { fundName: 'Axis Long Term Equity', amount: 150000, percentage: 17, returns: 24.8, riskLevel: 'medium' },
          { fundName: 'ICICI Prudential Gold ETF', amount: 100000, percentage: 11, returns: 12.3, riskLevel: 'low' }
        ],
        performanceMetrics: [
          { period: '1M', returns: 1.8, benchmark: 1.5, alpha: 0.3, beta: 0.85 },
          { period: '3M', returns: 6.5, benchmark: 5.8, alpha: 0.7, beta: 0.88 },
          { period: '6M', returns: 12.3, benchmark: 10.5, alpha: 1.8, beta: 0.92 },
          { period: '1Y', returns: 14.2, benchmark: 12.8, alpha: 1.4, beta: 0.95 }
        ]
      }
    ];
    setAnalyticsData(demoData);
  }, []);

  const getAggregatedData = () => {
    if (selectedClient === 'all') {
      return {
        totalAUM: analyticsData.reduce((sum, client) => sum + client.totalAUM, 0),
        totalInvestment: analyticsData.reduce((sum, client) => sum + client.totalInvestment, 0),
        currentValue: analyticsData.reduce((sum, client) => sum + client.currentValue, 0),
        unrealizedGains: analyticsData.reduce((sum, client) => sum + client.unrealizedGains, 0),
        avgXIRR: analyticsData.reduce((sum, client) => sum + client.xirr, 0) / analyticsData.length,
        avgSharpe: analyticsData.reduce((sum, client) => sum + client.sharpeRatio, 0) / analyticsData.length
      };
    }
    const client = analyticsData.find(c => c.clientId === selectedClient);
    return client ? {
      totalAUM: client.totalAUM,
      totalInvestment: client.totalInvestment,
      currentValue: client.currentValue,
      unrealizedGains: client.unrealizedGains,
      avgXIRR: client.xirr,
      avgSharpe: client.sharpeRatio
    } : null;
  };

  const aggregatedData = getAggregatedData();

  const renderSummaryView = () => (
    <div className="row">
      {/* Key Metrics */}
      <div className="col-12 mb-4">
        <div className="row">
          <div className="col-md-3">
            <div className="card bg-primary text-white">
              <div className="card-body text-center">
                <h6>Total AUM</h6>
                <h4>₹{((aggregatedData?.totalAUM || 0) / 100000).toFixed(1)}L</h4>
                <small>Across all clients</small>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-success text-white">
              <div className="card-body text-center">
                <h6>Unrealized Gains</h6>
                <h4>₹{((aggregatedData?.unrealizedGains || 0) / 100000).toFixed(1)}L</h4>
                <small>
                  {(((aggregatedData?.unrealizedGains || 0) / (aggregatedData?.totalInvestment || 1)) * 100).toFixed(1)}% returns
                </small>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-info text-white">
              <div className="card-body text-center">
                <h6>Average XIRR</h6>
                <h4>{(aggregatedData?.avgXIRR || 0).toFixed(1)}%</h4>
                <small>Annualized returns</small>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-warning text-white">
              <div className="card-body text-center">
                <h6>Sharpe Ratio</h6>
                <h4>{(aggregatedData?.avgSharpe || 0).toFixed(2)}</h4>
                <small>Risk-adjusted returns</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Client Performance Table */}
      <div className="col-12">
        <div className="card">
          <div className="card-header">
            <h5>Client Portfolio Performance</h5>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-light">
                  <tr>
                    <th style={{ width: '18%' }}>Client Name</th>
                    <th style={{ width: '12%' }}>AUM</th>
                    <th style={{ width: '12%' }}>Current Value</th>
                    <th style={{ width: '15%' }}>Unrealized Gains</th>
                    <th style={{ width: '10%' }}>XIRR</th>
                    <th style={{ width: '10%' }}>Sharpe Ratio</th>
                    <th style={{ width: '10%' }}>Risk Level</th>
                    <th style={{ width: '13%' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {analyticsData.map(client => (
                    <tr key={client.clientId}>
                      <td className="fw-bold">{client.clientName}</td>
                      <td>₹{(client.totalAUM / 100000).toFixed(1)}L</td>
                      <td>₹{(client.currentValue / 100000).toFixed(1)}L</td>
                      <td className="text-success">
                        +₹{(client.unrealizedGains / 1000).toFixed(0)}K
                        <small className="d-block">
                          ({((client.unrealizedGains / client.totalInvestment) * 100).toFixed(1)}%)
                        </small>
                      </td>
                      <td className="fw-bold text-primary">{client.xirr.toFixed(1)}%</td>
                      <td>{client.sharpeRatio.toFixed(2)}</td>
                      <td>
                        <span className={`badge ${
                          client.volatility < 15 ? 'bg-success' :
                          client.volatility < 20 ? 'bg-warning' : 'bg-danger'
                        }`}>
                          {client.volatility < 15 ? 'Low' :
                           client.volatility < 20 ? 'Medium' : 'High'}
                        </span>
                      </td>
                      <td>
                        <button 
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => setSelectedClient(client.clientId)}
                        >
                          View Details
                        </button>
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

  const renderDetailedView = () => {
    const client = analyticsData.find(c => c.clientId === selectedClient);
    if (!client) return <div>Select a client to view detailed analytics</div>;

    return (
      <div className="row">
        {/* Asset Allocation */}
        <div className="col-md-6 mb-4">
          <div className="card">
            <div className="card-header">
              <h6>Asset Allocation - {client.clientName}</h6>
            </div>
            <div className="card-body">
              {client.assetAllocation.map((asset, index) => (
                <div key={index} className="mb-3">
                  <div className="d-flex justify-content-between mb-1">
                    <span>{asset.category}</span>
                    <span className="fw-bold">{asset.percentage}%</span>
                  </div>
                  <div className="progress">
                    <div 
                      className="progress-bar" 
                      style={{ 
                        width: `${asset.percentage}%`,
                        backgroundColor: asset.color
                      }}
                    ></div>
                  </div>
                  <small className="text-muted">₹{(asset.amount / 100000).toFixed(1)}L</small>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Holdings */}
        <div className="col-md-6 mb-4">
          <div className="card">
            <div className="card-header">
              <h6>Top Holdings</h6>
            </div>
            <div className="card-body">
              {client.topHoldings.map((holding, index) => (
                <div key={index} className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <div className="fw-bold">{holding.fundName}</div>
                    <small className="text-muted">₹{(holding.amount / 100000).toFixed(1)}L ({holding.percentage}%)</small>
                  </div>
                  <div className="text-end">
                    <div className="fw-bold text-success">{holding.returns.toFixed(1)}%</div>
                    <span className={`badge ${
                      holding.riskLevel === 'low' ? 'bg-success' :
                      holding.riskLevel === 'medium' ? 'bg-warning' : 'bg-danger'
                    }`}>
                      {holding.riskLevel}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="col-12 mb-4">
          <div className="card">
            <div className="card-header">
              <h6>Performance vs Benchmark</h6>
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-sm mb-0">
                  <thead>
                    <tr>
                      <th>Period</th>
                      <th>Portfolio Returns</th>
                      <th>Benchmark</th>
                      <th>Alpha</th>
                      <th>Beta</th>
                      <th>Outperformance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {client.performanceMetrics.map((metric, index) => (
                      <tr key={index}>
                        <td className="fw-bold">{metric.period}</td>
                        <td className="text-success">{metric.returns.toFixed(1)}%</td>
                        <td>{metric.benchmark.toFixed(1)}%</td>
                        <td>{metric.alpha.toFixed(1)}</td>
                        <td>{metric.beta.toFixed(2)}</td>
                        <td className={`fw-bold ${
                          metric.returns > metric.benchmark ? 'text-success' : 'text-danger'
                        }`}>
                          {metric.returns > metric.benchmark ? '+' : ''}{(metric.returns - metric.benchmark).toFixed(1)}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Risk Metrics */}
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h6>Risk Analysis</h6>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-3">
                  <div className="text-center p-3 border rounded">
                    <h6>Volatility</h6>
                    <h4 className="text-warning">{client.volatility.toFixed(1)}%</h4>
                    <small className="text-muted">Standard Deviation</small>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="text-center p-3 border rounded">
                    <h6>Max Drawdown</h6>
                    <h4 className="text-danger">{client.maxDrawdown.toFixed(1)}%</h4>
                    <small className="text-muted">Worst decline</small>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="text-center p-3 border rounded">
                    <h6>Sharpe Ratio</h6>
                    <h4 className="text-info">{client.sharpeRatio.toFixed(2)}</h4>
                    <small className="text-muted">Risk-adjusted return</small>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="text-center p-3 border rounded">
                    <h6>XIRR</h6>
                    <h4 className="text-success">{client.xirr.toFixed(1)}%</h4>
                    <small className="text-muted">Annualized return</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="broker-portfolio-analytics">
      <div className="container-fluid p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">📊 Portfolio Analytics</h2>
          <div className="d-flex gap-2">
            <select
              className="form-select"
              value={selectedClient}
              onChange={(e) => setSelectedClient(e.target.value)}
              style={{ width: 'auto' }}
            >
              <option value="all">All Clients</option>
              {analyticsData.map(client => (
                <option key={client.clientId} value={client.clientId}>
                  {client.clientName}
                </option>
              ))}
            </select>
            <select
              className="form-select"
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
              style={{ width: 'auto' }}
            >
              <option value="1M">1 Month</option>
              <option value="3M">3 Months</option>
              <option value="6M">6 Months</option>
              <option value="1Y">1 Year</option>
              <option value="3Y">3 Years</option>
            </select>
            <button className="btn btn-success">
              <i className="fas fa-download me-2"></i>Export Report
            </button>
          </div>
        </div>

        {/* View Mode Tabs */}
        <div className="row mb-4">
          <div className="col-12">
            <ul className="nav nav-tabs">
              <li className="nav-item">
                <button 
                  className={`nav-link ${viewMode === 'summary' ? 'active' : ''}`}
                  onClick={() => setViewMode('summary')}
                >
                  <i className="fas fa-chart-bar me-2"></i>Summary View
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${viewMode === 'detailed' ? 'active' : ''}`}
                  onClick={() => setViewMode('detailed')}
                >
                  <i className="fas fa-chart-line me-2"></i>Detailed Analysis
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${viewMode === 'comparison' ? 'active' : ''}`}
                  onClick={() => setViewMode('comparison')}
                >
                  <i className="fas fa-balance-scale me-2"></i>Client Comparison
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Content based on view mode */}
        {viewMode === 'summary' && renderSummaryView()}
        {viewMode === 'detailed' && renderDetailedView()}
        {viewMode === 'comparison' && (
          <div className="text-center py-5">
            <i className="fas fa-chart-area fa-3x text-muted mb-3"></i>
            <h5>Client Comparison View</h5>
            <p className="text-muted">Compare multiple clients side by side</p>
          </div>
        )}

        {/* Insights & Recommendations */}
        <div className="row mt-4">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h5>💡 Portfolio Insights & Recommendations</h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-4">
                    <div className="p-3 border rounded bg-light">
                      <h6><i className="fas fa-chart-line text-success me-2"></i>Performance Alert</h6>
                      <p className="mb-0">Rajesh Kumar's portfolio is outperforming benchmark by 4.3% this year.</p>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="p-3 border rounded bg-light">
                      <h6><i className="fas fa-exclamation-triangle text-warning me-2"></i>Risk Warning</h6>
                      <p className="mb-0">Consider rebalancing high-volatility positions in mid-cap funds.</p>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="p-3 border rounded bg-light">
                      <h6><i className="fas fa-lightbulb text-info me-2"></i>Opportunity</h6>
                      <p className="mb-0">Debt allocation is below optimal range. Consider increasing to 20-25%.</p>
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

export default BrokerPortfolioAnalytics;