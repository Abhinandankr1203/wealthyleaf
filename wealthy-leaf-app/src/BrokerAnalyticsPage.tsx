import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

const BrokerAnalyticsPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'1M' | '3M' | '6M' | '1Y'>('6M');

  const aumGrowthData = [
    { month: 'May 2024', aum: 2800000, clients: 38, newClients: 3 },
    { month: 'Jun 2024', aum: 3100000, clients: 41, newClients: 3 },
    { month: 'Jul 2024', aum: 3350000, clients: 43, newClients: 2 },
    { month: 'Aug 2024', aum: 3600000, clients: 45, newClients: 2 },
    { month: 'Sep 2024', aum: 3850000, clients: 47, newClients: 2 },
    { month: 'Oct 2024', aum: 4100000, clients: 49, newClients: 2 }
  ];

  const categoryWiseAUM = [
    { category: 'Large Cap', aum: 1640000, percentage: 40, color: '#8884d8' },
    { category: 'Mid Cap', aum: 820000, percentage: 20, color: '#82ca9d' },
    { category: 'Small Cap', aum: 615000, percentage: 15, color: '#ffc658' },
    { category: 'ELSS', aum: 492000, percentage: 12, color: '#ff7300' },
    { category: 'Debt', aum: 328000, percentage: 8, color: '#00ff88' },
    { category: 'Hybrid', aum: 205000, percentage: 5, color: '#ff8042' }
  ];

  const clientAcquisitionData = [
    { month: 'May', organic: 2, referral: 1, digital: 0 },
    { month: 'Jun', organic: 1, referral: 2, digital: 0 },
    { month: 'Jul', organic: 1, referral: 1, digital: 0 },
    { month: 'Aug', organic: 1, referral: 0, digital: 1 },
    { month: 'Sep', organic: 2, referral: 0, digital: 0 },
    { month: 'Oct', organic: 1, referral: 1, digital: 0 }
  ];

  const sipTrendData = [
    { month: 'May', totalSIPs: 85, newSIPs: 8, stoppedSIPs: 2, avgAmount: 4200 },
    { month: 'Jun', totalSIPs: 91, newSIPs: 8, stoppedSIPs: 2, avgAmount: 4350 },
    { month: 'Jul', totalSIPs: 96, newSIPs: 7, stoppedSIPs: 2, avgAmount: 4500 },
    { month: 'Aug', totalSIPs: 102, newSIPs: 8, stoppedSIPs: 2, avgAmount: 4650 },
    { month: 'Sep', totalSIPs: 108, newSIPs: 8, stoppedSIPs: 2, avgAmount: 4800 },
    { month: 'Oct', totalSIPs: 115, newSIPs: 9, stoppedSIPs: 2, avgAmount: 4950 }
  ];

  const currentAUM = aumGrowthData[aumGrowthData.length - 1]?.aum || 0;
  const previousAUM = aumGrowthData[aumGrowthData.length - 2]?.aum || 0;
  const aumGrowth = ((currentAUM - previousAUM) / previousAUM * 100).toFixed(1);

  const totalSIPs = sipTrendData[sipTrendData.length - 1]?.totalSIPs || 0;
  const avgSIPAmount = sipTrendData[sipTrendData.length - 1]?.avgAmount || 0;

  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">
          <i className="fas fa-chart-bar text-primary me-2"></i>
          Business Analytics
        </h1>
        <div className="btn-group">
          <button 
            className={`btn ${selectedPeriod === '1M' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setSelectedPeriod('1M')}
          >
            1M
          </button>
          <button 
            className={`btn ${selectedPeriod === '3M' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setSelectedPeriod('3M')}
          >
            3M
          </button>
          <button 
            className={`btn ${selectedPeriod === '6M' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setSelectedPeriod('6M')}
          >
            6M
          </button>
          <button 
            className={`btn ${selectedPeriod === '1Y' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setSelectedPeriod('1Y')}
          >
            1Y
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">₹{currentAUM.toLocaleString()}</div>
            <div className="metric-label">Current AUM (+{aumGrowth}%)</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">{totalSIPs}</div>
            <div className="metric-label">Active SIPs</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">₹{avgSIPAmount.toLocaleString()}</div>
            <div className="metric-label">Avg SIP Amount</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">₹{(totalSIPs * avgSIPAmount).toLocaleString()}</div>
            <div className="metric-label">Monthly SIP AUM</div>
          </div>
        </div>
      </div>

      {/* AUM Growth Chart */}
      <div className="row mb-4">
        <div className="col-md-8">
          <div className="chart-container">
            <h5 className="chart-title">
              <i className="fas fa-chart-area text-primary me-2"></i>
              AUM Growth Trend
            </h5>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={aumGrowthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `₹${Number(value).toLocaleString()}`} />
                <Area 
                  type="monotone" 
                  dataKey="aum" 
                  stroke="#8884d8" 
                  fill="#8884d8" 
                  fillOpacity={0.3}
                  name="AUM"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="col-md-4">
          <div className="chart-container">
            <h5 className="chart-title">
              <i className="fas fa-chart-pie text-success me-2"></i>
              Category-wise AUM
            </h5>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={categoryWiseAUM}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="aum"
                >
                  {categoryWiseAUM.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `₹${Number(value).toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Client Acquisition and SIP Trends */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="chart-container">
            <h5 className="chart-title">
              <i className="fas fa-user-plus text-info me-2"></i>
              Client Acquisition Channels
            </h5>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={clientAcquisitionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="organic" stackId="a" fill="#8884d8" name="Organic" />
                <Bar dataKey="referral" stackId="a" fill="#82ca9d" name="Referral" />
                <Bar dataKey="digital" stackId="a" fill="#ffc658" name="Digital" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="col-md-6">
          <div className="chart-container">
            <h5 className="chart-title">
              <i className="fas fa-calendar-alt text-warning me-2"></i>
              SIP Growth Trend
            </h5>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={sipTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="totalSIPs" stroke="#8884d8" strokeWidth={3} name="Total SIPs" />
                <Line type="monotone" dataKey="newSIPs" stroke="#82ca9d" strokeWidth={2} name="New SIPs" />
                <Line type="monotone" dataKey="stoppedSIPs" stroke="#ff7300" strokeWidth={2} name="Stopped SIPs" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Detailed Analytics Tables */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="enhanced-card">
            <div className="card-header bg-transparent">
              <h5 className="mb-0">
                <i className="fas fa-chart-pie text-primary me-2"></i>
                Category Performance
              </h5>
            </div>
            <div className="table-responsive">
              <table className="table modern-table mb-0">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>AUM</th>
                    <th>Share</th>
                    <th>Growth</th>
                  </tr>
                </thead>
                <tbody>
                  {categoryWiseAUM.map((category, index) => (
                    <tr key={index}>
                      <td className="fw-bold">{category.category}</td>
                      <td>₹{category.aum.toLocaleString()}</td>
                      <td>{category.percentage}%</td>
                      <td className="text-success">+12%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="enhanced-card">
            <div className="card-header bg-transparent">
              <h5 className="mb-0">
                <i className="fas fa-calendar-check text-success me-2"></i>
                SIP Analytics
              </h5>
            </div>
            <div className="table-responsive">
              <table className="table modern-table mb-0">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>New SIPs</th>
                    <th>Stopped</th>
                    <th>Net Growth</th>
                  </tr>
                </thead>
                <tbody>
                  {sipTrendData.slice(-4).map((data, index) => (
                    <tr key={index}>
                      <td className="fw-bold">{data.month}</td>
                      <td className="text-success">{data.newSIPs}</td>
                      <td className="text-danger">{data.stoppedSIPs}</td>
                      <td className="fw-bold text-primary">+{data.newSIPs - data.stoppedSIPs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Business Insights */}
      <div className="row">
        <div className="col-md-4">
          <div className="enhanced-card p-4">
            <h5 className="mb-3">
              <i className="fas fa-lightbulb text-warning me-2"></i>
              Key Insights
            </h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <i className="fas fa-arrow-up text-success me-2"></i>
                AUM grew by {aumGrowth}% this month
              </li>
              <li className="mb-2">
                <i className="fas fa-star text-warning me-2"></i>
                Large Cap funds dominate portfolio (40%)
              </li>
              <li className="mb-2">
                <i className="fas fa-users text-info me-2"></i>
                Referrals are top acquisition channel
              </li>
              <li className="mb-2">
                <i className="fas fa-chart-line text-primary me-2"></i>
                SIP retention rate: 95%
              </li>
            </ul>
          </div>
        </div>
        <div className="col-md-4">
          <div className="enhanced-card p-4">
            <h5 className="mb-3">
              <i className="fas fa-target text-primary me-2"></i>
              Growth Opportunities
            </h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <i className="fas fa-plus text-success me-2"></i>
                Increase small cap allocation
              </li>
              <li className="mb-2">
                <i className="fas fa-handshake text-info me-2"></i>
                Focus on referral programs
              </li>
              <li className="mb-2">
                <i className="fas fa-mobile text-warning me-2"></i>
                Improve digital acquisition
              </li>
              <li className="mb-2">
                <i className="fas fa-graduation-cap text-primary me-2"></i>
                Client education initiatives
              </li>
            </ul>
          </div>
        </div>
        <div className="col-md-4">
          <div className="enhanced-card p-4">
            <h5 className="mb-3">
              <i className="fas fa-exclamation-triangle text-danger me-2"></i>
              Action Items
            </h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <i className="fas fa-phone text-warning me-2"></i>
                Follow up with 3 inactive clients
              </li>
              <li className="mb-2">
                <i className="fas fa-balance-scale text-info me-2"></i>
                Rebalance 5 portfolios this month
              </li>
              <li className="mb-2">
                <i className="fas fa-file-alt text-primary me-2"></i>
                Send quarterly reports to all clients
              </li>
              <li className="mb-2">
                <i className="fas fa-calendar text-success me-2"></i>
                Schedule 8 client review meetings
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrokerAnalyticsPage;