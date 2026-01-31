import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';
import { portfolioHoldings, assetAllocation, getPortfolioHoldings, getAssetAllocation } from './services/investmentData';

interface PortfolioMetrics {
  purchaseValue: number;
  currentValue: number;
  unrealizedGain: number;
  dayChange: number;
  dayChangePercentage: number;
  dividendInterest: number;
}

const EnhancedPortfolioDashboard: React.FC = () => {
  const [selectedView, setSelectedView] = useState<'summary' | 'detailed' | 'performance'>('summary');
  const [selectedPeriod, setSelectedPeriod] = useState<'1D' | '1W' | '1M' | '3M' | '1Y' | 'ALL'>('1M');
  const [realPortfolioData, setRealPortfolioData] = useState(portfolioHoldings);
  const [realAllocationData, setRealAllocationData] = useState(assetAllocation);
  const [loading, setLoading] = useState(true);

  // Load real portfolio data
  useEffect(() => {
    const loadRealPortfolioData = async () => {
      try {
        setLoading(true);
        console.log('🚀 Loading real portfolio data in Enhanced Dashboard...');
        
        const [realHoldings, realAllocation] = await Promise.all([
          getPortfolioHoldings(),
          getAssetAllocation()
        ]);
        
        setRealPortfolioData(realHoldings);
        setRealAllocationData(realAllocation);
        
        console.log('✅ Real portfolio data loaded in Enhanced Dashboard');
      } catch (error) {
        console.error('❌ Error loading real portfolio data:', error);
        // Keep using demo data as fallback
      } finally {
        setLoading(false);
      }
    };

    loadRealPortfolioData();
  }, []);

  // Calculate portfolio metrics using real data
  const calculateMetrics = (): PortfolioMetrics => {
    const purchaseValue = realPortfolioData.reduce((sum, holding) => sum + ((holding.avgBuyPrice || 0) * (holding.quantity || 0)), 0);
    const currentValue = realPortfolioData.reduce((sum, holding) => sum + ((holding.currentPrice || 0) * (holding.quantity || 0)), 0);
    const unrealizedGain = currentValue - purchaseValue;
    const dayChange = realPortfolioData.reduce((sum, holding) => sum + ((holding.dayChange || 0) * (holding.quantity || 0)), 0);
    const dayChangePercentage = (dayChange / currentValue) * 100;
    const dividendInterest = 1250; // Mock dividend data

    return {
      purchaseValue,
      currentValue,
      unrealizedGain,
      dayChange,
      dayChangePercentage,
      dividendInterest
    };
  };

  const metrics = calculateMetrics();

  // Performance data for chart
  const performanceData = [
    { date: '01 Oct', value: 240000 },
    { date: '05 Oct', value: 242000 },
    { date: '10 Oct', value: 245000 },
    { date: '15 Oct', value: 243000 },
    { date: '20 Oct', value: 248000 },
    { date: '25 Oct', value: 252000 },
    { date: '30 Oct', value: metrics.currentValue }
  ];

  // Category allocation with colors
  const categoryData = assetAllocation.map((item, index) => ({
    ...item,
    color: ['#00d4aa', '#51cf66', '#ffd43b', '#ff6b6b'][index] || '#8884d8'
  }));

  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">
          <i className="fas fa-briefcase text-primary me-2"></i>
          Portfolio Overview
        </h1>
        <div className="btn-group">
          <button 
            className={`btn ${selectedView === 'summary' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setSelectedView('summary')}
          >
            Summary
          </button>
          <button 
            className={`btn ${selectedView === 'detailed' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setSelectedView('detailed')}
          >
            Detailed
          </button>
          <button 
            className={`btn ${selectedView === 'performance' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setSelectedView('performance')}
          >
            Performance
          </button>
        </div>
      </div>

      {/* Portfolio Metrics Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="portfolio-metric-card">
            <div className="metric-icon">
              <i className="fas fa-shopping-cart text-primary"></i>
            </div>
            <div className="metric-content">
              <div className="metric-label">Purchase Value</div>
              <div className="metric-value">₹{metrics.purchaseValue.toLocaleString()}</div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="portfolio-metric-card">
            <div className="metric-icon">
              <i className="fas fa-chart-line text-success"></i>
            </div>
            <div className="metric-content">
              <div className="metric-label">Current Value</div>
              <div className="metric-value">₹{metrics.currentValue.toLocaleString()}</div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="portfolio-metric-card">
            <div className="metric-icon">
              <i className="fas fa-arrow-up text-info"></i>
            </div>
            <div className="metric-content">
              <div className="metric-label">Unrealized Gain</div>
              <div className={`metric-value ${metrics.unrealizedGain >= 0 ? 'text-success' : 'text-danger'}`}>
                ₹{metrics.unrealizedGain.toLocaleString()}
              </div>
              <div className={`metric-change ${metrics.unrealizedGain >= 0 ? 'text-success' : 'text-danger'}`}>
                ({((metrics.unrealizedGain / metrics.purchaseValue) * 100).toFixed(2)}%)
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="portfolio-metric-card">
            <div className="metric-icon">
              <i className="fas fa-coins text-warning"></i>
            </div>
            <div className="metric-content">
              <div className="metric-label">Dividend/Interest</div>
              <div className="metric-value">₹{metrics.dividendInterest.toLocaleString()}</div>
              <div className="metric-change text-muted">
                1 day Change: <span className={metrics.dayChange >= 0 ? 'text-success' : 'text-danger'}>
                  ₹{metrics.dayChange.toFixed(0)} ({metrics.dayChangePercentage.toFixed(2)}%)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Based on Selected View */}
      {selectedView === 'summary' && (
        <div className="row">
          <div className="col-md-8">
            <div className="chart-container">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="chart-title">Portfolio Performance</h5>
                <div className="btn-group btn-group-sm">
                  {['1D', '1W', '1M', '3M', '1Y', 'ALL'].map(period => (
                    <button
                      key={period}
                      className={`btn ${selectedPeriod === period ? 'btn-primary' : 'btn-outline-primary'}`}
                      onClick={() => setSelectedPeriod(period as any)}
                    >
                      {period}
                    </button>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e9ecef" />
                  <XAxis 
                    dataKey="date" 
                    tick={{ fill: '#6c757d', fontSize: 12 }}
                    axisLine={{ stroke: '#e9ecef' }}
                  />
                  <YAxis 
                    tick={{ fill: '#6c757d', fontSize: 12 }}
                    axisLine={{ stroke: '#e9ecef' }}
                  />
                  <Tooltip 
                    formatter={(value) => `₹${Number(value).toLocaleString()}`}
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e9ecef',
                      borderRadius: '8px',
                      color: '#2c3e50'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#00d4aa" 
                    strokeWidth={3}
                    dot={{ fill: '#00d4aa', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="col-md-4">
            <div className="chart-container">
              <h5 className="chart-title">Category Allocation</h5>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }: any) => `${name}: ${((percent as number) * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value) => `${value}%`}
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e9ecef',
                      borderRadius: '8px',
                      color: '#2c3e50'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="allocation-legend mt-3">
                {categoryData.map((item, index) => (
                  <div key={index} className="d-flex justify-content-between align-items-center mb-2">
                    <div className="d-flex align-items-center">
                      <div 
                        className="legend-color me-2"
                        style={{ backgroundColor: item.color }}
                      ></div>
                      <span className="small">{item.name}</span>
                    </div>
                    <span className="fw-bold small">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedView === 'detailed' && (
        <div className="detailed-holdings">
          <div className="enhanced-card">
            <div className="card-header bg-transparent">
              <h5 className="mb-0">
                <i className="fas fa-list text-primary me-2"></i>
                Detailed Holdings
              </h5>
            </div>
            <div className="table-responsive">
              <table className="table modern-table mb-0" style={{ minWidth: '700px' }}>
                <thead>
                  <tr>
                    <th>Fund Name</th>
                    <th>Category</th>
                    <th>Units</th>
                    <th>Avg Cost</th>
                    <th>Current NAV</th>
                    <th>Current Value</th>
                    <th>P&L</th>
                    <th>Returns</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {portfolioHoldings.map((holding) => {
                    const returns = ((holding.currentPrice - holding.avgBuyPrice) / holding.avgBuyPrice) * 100;
                    return (
                      <tr key={holding.id}>
                        <td>
                          <div className="fund-info">
                            <div className="fw-bold">{holding.name}</div>
                            <small className="text-muted">Direct Growth</small>
                          </div>
                        </td>
                        <td>
                          <span className="badge bg-primary">{holding.category}</span>
                        </td>
                        <td className="fw-bold">{holding.quantity.toLocaleString()}</td>
                        <td>₹{holding.avgBuyPrice.toFixed(2)}</td>
                        <td>₹{holding.currentPrice.toFixed(2)}</td>
                        <td className="fw-bold">₹{holding.totalValue.toLocaleString()}</td>
                        <td className={holding.pl >= 0 ? 'text-success fw-bold' : 'text-danger fw-bold'}>
                          ₹{holding.pl.toLocaleString()}
                        </td>
                        <td className={returns >= 0 ? 'text-success fw-bold' : 'text-danger fw-bold'}>
                          {returns.toFixed(2)}%
                        </td>
                        <td>
                          <div className="btn-group btn-group-sm">
                            <button className="btn btn-outline-primary">
                              <i className="fas fa-plus"></i>
                            </button>
                            <button className="btn btn-outline-danger">
                              <i className="fas fa-minus"></i>
                            </button>
                            <button className="btn btn-outline-info">
                              <i className="fas fa-chart-line"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {selectedView === 'performance' && (
        <div className="performance-analysis">
          <div className="row">
            <div className="col-md-6">
              <div className="chart-container">
                <h5 className="chart-title">Returns Analysis</h5>
                <div className="returns-grid">
                  <div className="return-item">
                    <div className="return-period">1 Day</div>
                    <div className="return-value text-success">+0.85%</div>
                  </div>
                  <div className="return-item">
                    <div className="return-period">1 Week</div>
                    <div className="return-value text-success">+2.34%</div>
                  </div>
                  <div className="return-item">
                    <div className="return-period">1 Month</div>
                    <div className="return-value text-success">+5.67%</div>
                  </div>
                  <div className="return-item">
                    <div className="return-period">3 Months</div>
                    <div className="return-value text-success">+12.45%</div>
                  </div>
                  <div className="return-item">
                    <div className="return-period">1 Year</div>
                    <div className="return-value text-success">+18.92%</div>
                  </div>
                  <div className="return-item">
                    <div className="return-period">Since Inception</div>
                    <div className="return-value text-success">+24.67%</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="chart-container">
                <h5 className="chart-title">Risk Metrics</h5>
                <div className="risk-metrics">
                  <div className="risk-item">
                    <span>Portfolio Beta</span>
                    <span className="fw-bold">0.85</span>
                  </div>
                  <div className="risk-item">
                    <span>Sharpe Ratio</span>
                    <span className="fw-bold">1.24</span>
                  </div>
                  <div className="risk-item">
                    <span>Standard Deviation</span>
                    <span className="fw-bold">12.5%</span>
                  </div>
                  <div className="risk-item">
                    <span>Maximum Drawdown</span>
                    <span className="fw-bold text-danger">-8.2%</span>
                  </div>
                  <div className="risk-item">
                    <span>Alpha</span>
                    <span className="fw-bold text-success">+2.3%</span>
                  </div>
                  <div className="risk-item">
                    <span>Information Ratio</span>
                    <span className="fw-bold">0.67</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="row mt-4">
        <div className="col-md-3">
          <div className="enhanced-card p-3 text-center">
            <i className="fas fa-plus-circle fa-2x text-success mb-2"></i>
            <h6>Invest More</h6>
            <button className="btn btn-outline-success btn-sm">Add Funds</button>
          </div>
        </div>
        <div className="col-md-3">
          <div className="enhanced-card p-3 text-center">
            <i className="fas fa-balance-scale fa-2x text-primary mb-2"></i>
            <h6>Rebalance</h6>
            <button className="btn btn-outline-primary btn-sm">Optimize</button>
          </div>
        </div>
        <div className="col-md-3">
          <div className="enhanced-card p-3 text-center">
            <i className="fas fa-file-download fa-2x text-info mb-2"></i>
            <h6>Reports</h6>
            <button className="btn btn-outline-info btn-sm">Download</button>
          </div>
        </div>
        <div className="col-md-3">
          <div className="enhanced-card p-3 text-center">
            <i className="fas fa-cog fa-2x text-warning mb-2"></i>
            <h6>Settings</h6>
            <button className="btn btn-outline-warning btn-sm">Configure</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedPortfolioDashboard;