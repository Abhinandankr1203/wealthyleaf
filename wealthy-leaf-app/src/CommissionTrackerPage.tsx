import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

interface CommissionData {
  month: string;
  trailCommission: number;
  upfrontCommission: number;
  totalCommission: number;
  aum: number;
}

interface AMCCommission {
  amc: string;
  commission: number;
  percentage: number;
  color: string;
}

const CommissionTrackerPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'6M' | '1Y' | '2Y'>('1Y');
  
  const commissionData: CommissionData[] = [
    { month: 'Apr 2024', trailCommission: 12500, upfrontCommission: 8000, totalCommission: 20500, aum: 2500000 },
    { month: 'May 2024', trailCommission: 13200, upfrontCommission: 9500, totalCommission: 22700, aum: 2650000 },
    { month: 'Jun 2024', trailCommission: 14100, upfrontCommission: 7200, totalCommission: 21300, aum: 2820000 },
    { month: 'Jul 2024', trailCommission: 15300, upfrontCommission: 11000, totalCommission: 26300, aum: 3060000 },
    { month: 'Aug 2024', trailCommission: 16800, upfrontCommission: 8800, totalCommission: 25600, aum: 3360000 },
    { month: 'Sep 2024', trailCommission: 18200, upfrontCommission: 12500, totalCommission: 30700, aum: 3640000 },
    { month: 'Oct 2024', trailCommission: 19500, upfrontCommission: 9200, totalCommission: 28700, aum: 3900000 }
  ];

  const amcCommissions: AMCCommission[] = [
    { amc: 'HDFC AMC', commission: 45000, percentage: 28, color: '#8884d8' },
    { amc: 'ICICI Prudential', commission: 38000, percentage: 24, color: '#82ca9d' },
    { amc: 'Axis AMC', commission: 32000, percentage: 20, color: '#ffc658' },
    { amc: 'Mirae Asset', commission: 25000, percentage: 16, color: '#ff7300' },
    { amc: 'SBI AMC', commission: 19000, percentage: 12, color: '#00ff88' }
  ];

  // Transform AMC data for PieChart
  const pieChartData = amcCommissions.map(item => ({
    name: item.amc,
    value: item.commission,
    color: item.color
  }));

  const totalCommissionYTD = commissionData.reduce((sum, data) => sum + data.totalCommission, 0);
  const totalTrailCommission = commissionData.reduce((sum, data) => sum + data.trailCommission, 0);
  const totalUpfrontCommission = commissionData.reduce((sum, data) => sum + data.upfrontCommission, 0);
  const currentAUM = commissionData[commissionData.length - 1]?.aum || 0;

  const avgCommissionRate = ((totalCommissionYTD / currentAUM) * 100).toFixed(3);

  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">
          <i className="fas fa-money-bill-wave text-primary me-2"></i>
          Commission Tracker
        </h1>
        <div className="btn-group">
          <button 
            className={`btn ${selectedPeriod === '6M' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setSelectedPeriod('6M')}
          >
            6 Months
          </button>
          <button 
            className={`btn ${selectedPeriod === '1Y' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setSelectedPeriod('1Y')}
          >
            1 Year
          </button>
          <button 
            className={`btn ${selectedPeriod === '2Y' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setSelectedPeriod('2Y')}
          >
            2 Years
          </button>
        </div>
      </div>

      {/* Commission Overview Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">₹{totalCommissionYTD.toLocaleString()}</div>
            <div className="metric-label">Total Commission (YTD)</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">₹{totalTrailCommission.toLocaleString()}</div>
            <div className="metric-label">Trail Commission</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">₹{totalUpfrontCommission.toLocaleString()}</div>
            <div className="metric-label">Upfront Commission</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">{avgCommissionRate}%</div>
            <div className="metric-label">Avg Commission Rate</div>
          </div>
        </div>
      </div>

      {/* Commission Trend Chart */}
      <div className="row mb-4">
        <div className="col-md-8">
          <div className="chart-container">
            <h5 className="chart-title">
              <i className="fas fa-chart-line text-primary me-2"></i>
              Commission Trend Analysis
            </h5>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={commissionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `₹${Number(value).toLocaleString()}`} />
                <Line 
                  type="monotone" 
                  dataKey="totalCommission" 
                  stroke="#8884d8" 
                  strokeWidth={3}
                  name="Total Commission"
                />
                <Line 
                  type="monotone" 
                  dataKey="trailCommission" 
                  stroke="#82ca9d" 
                  strokeWidth={2}
                  name="Trail Commission"
                />
                <Line 
                  type="monotone" 
                  dataKey="upfrontCommission" 
                  stroke="#ffc658" 
                  strokeWidth={2}
                  name="Upfront Commission"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="col-md-4">
          <div className="chart-container">
            <h5 className="chart-title">
              <i className="fas fa-chart-pie text-success me-2"></i>
              AMC-wise Commission
            </h5>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `₹${Number(value).toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Commission Breakdown Table */}
      <div className="row mb-4">
        <div className="col-md-8">
          <div className="enhanced-card">
            <div className="card-header bg-transparent">
              <h5 className="mb-0">
                <i className="fas fa-table text-info me-2"></i>
                Monthly Commission Breakdown
              </h5>
            </div>
            <div className="table-responsive">
              <table className="table modern-table mb-0">
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Trail Commission</th>
                    <th>Upfront Commission</th>
                    <th>Total Commission</th>
                    <th>AUM</th>
                    <th>Commission Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {commissionData.map((data, index) => (
                    <tr key={index}>
                      <td className="fw-bold">{data.month}</td>
                      <td className="text-success">₹{data.trailCommission.toLocaleString()}</td>
                      <td className="text-info">₹{data.upfrontCommission.toLocaleString()}</td>
                      <td className="fw-bold">₹{data.totalCommission.toLocaleString()}</td>
                      <td>₹{data.aum.toLocaleString()}</td>
                      <td className="text-primary">
                        {((data.totalCommission / data.aum) * 100).toFixed(3)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="enhanced-card p-4">
            <h5 className="mb-3">
              <i className="fas fa-building text-warning me-2"></i>
              Top AMC Partners
            </h5>
            {amcCommissions.map((amc, index) => (
              <div key={index} className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <div className="fw-bold">{amc.amc}</div>
                  <small className="text-muted">{amc.percentage}% of total</small>
                </div>
                <div className="text-end">
                  <div className="fw-bold text-success">₹{amc.commission.toLocaleString()}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Commission Analytics */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="chart-container">
            <h5 className="chart-title">
              <i className="fas fa-chart-bar text-warning me-2"></i>
              Commission vs AUM Growth
            </h5>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={commissionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `₹${Number(value).toLocaleString()}`} />
                <Bar dataKey="totalCommission" fill="#8884d8" name="Commission" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="col-md-6">
          <div className="enhanced-card p-4">
            <h5 className="mb-3">
              <i className="fas fa-calculator text-primary me-2"></i>
              Commission Projections
            </h5>
            <div className="row text-center mb-3">
              <div className="col-6">
                <div className="fw-bold text-primary fs-4">₹{(totalCommissionYTD * 1.2).toLocaleString()}</div>
                <small className="text-muted">Projected Next Month</small>
              </div>
              <div className="col-6">
                <div className="fw-bold text-success fs-4">₹{(totalCommissionYTD * 4).toLocaleString()}</div>
                <small className="text-muted">Projected Annual</small>
              </div>
            </div>
            
            <div className="mb-3">
              <h6>Growth Insights</h6>
              <ul className="list-unstyled">
                <li><i className="fas fa-arrow-up text-success me-2"></i>Trail commission growing at 15% monthly</li>
                <li><i className="fas fa-chart-line text-info me-2"></i>AUM increased by 56% this year</li>
                <li><i className="fas fa-star text-warning me-2"></i>Top performing AMC: HDFC</li>
              </ul>
            </div>

            <button className="btn btn-primary-modern w-100">
              <i className="fas fa-download me-2"></i>Download Report
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row">
        <div className="col-md-4">
          <div className="enhanced-card p-4 text-center">
            <i className="fas fa-file-invoice fa-3x text-primary mb-3"></i>
            <h6>Commission Statement</h6>
            <p className="text-muted">Generate detailed commission statements</p>
            <button className="btn btn-outline-primary">Generate</button>
          </div>
        </div>
        <div className="col-md-4">
          <div className="enhanced-card p-4 text-center">
            <i className="fas fa-chart-area fa-3x text-success mb-3"></i>
            <h6>Performance Analysis</h6>
            <p className="text-muted">Analyze commission performance trends</p>
            <button className="btn btn-outline-success">Analyze</button>
          </div>
        </div>
        <div className="col-md-4">
          <div className="enhanced-card p-4 text-center">
            <i className="fas fa-cog fa-3x text-info mb-3"></i>
            <h6>Commission Settings</h6>
            <p className="text-muted">Configure commission tracking preferences</p>
            <button className="btn btn-outline-info">Configure</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommissionTrackerPage;