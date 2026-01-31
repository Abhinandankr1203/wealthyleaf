import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

const AdminAnalyticsPage: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<'1M' | '3M' | '6M' | '1Y'>('6M');

  const platformGrowthData = [
    { month: 'May 2024', totalUsers: 1250, investors: 1100, brokers: 45, admins: 5, totalAUM: 125000000 },
    { month: 'Jun 2024', totalUsers: 1380, investors: 1220, brokers: 48, admins: 5, totalAUM: 142000000 },
    { month: 'Jul 2024', totalUsers: 1520, investors: 1350, brokers: 52, admins: 5, totalAUM: 165000000 },
    { month: 'Aug 2024', totalUsers: 1680, investors: 1490, brokers: 55, admins: 5, totalAUM: 189000000 },
    { month: 'Sep 2024', totalUsers: 1850, investors: 1640, brokers: 58, admins: 5, totalAUM: 218000000 },
    { month: 'Oct 2024', totalUsers: 2020, investors: 1790, brokers: 62, admins: 5, totalAUM: 245000000 }
  ];

  const revenueData = [
    { month: 'May', subscriptions: 125000, commissions: 85000, fees: 25000 },
    { month: 'Jun', subscriptions: 138000, commissions: 95000, fees: 28000 },
    { month: 'Jul', subscriptions: 152000, commissions: 108000, fees: 32000 },
    { month: 'Aug', subscriptions: 168000, commissions: 125000, fees: 35000 },
    { month: 'Sep', subscriptions: 185000, commissions: 142000, fees: 38000 },
    { month: 'Oct', subscriptions: 202000, commissions: 158000, fees: 42000 }
  ];

  const fundCategoryData = [
    { category: 'Large Cap', aum: 98000000, users: 1250, color: '#8884d8' },
    { category: 'Mid Cap', aum: 49000000, users: 890, color: '#82ca9d' },
    { category: 'Small Cap', aum: 36750000, users: 650, color: '#ffc658' },
    { category: 'ELSS', aum: 29400000, users: 980, color: '#ff7300' },
    { category: 'Debt', aum: 19600000, users: 420, color: '#00ff88' },
    { category: 'Hybrid', aum: 12250000, users: 320, color: '#ff8042' }
  ];

  const userEngagementData = [
    { month: 'May', dailyActive: 450, monthlyActive: 1100, transactions: 2800 },
    { month: 'Jun', dailyActive: 520, monthlyActive: 1220, transactions: 3200 },
    { month: 'Jul', dailyActive: 580, monthlyActive: 1350, transactions: 3650 },
    { month: 'Aug', dailyActive: 640, monthlyActive: 1490, transactions: 4100 },
    { month: 'Sep', dailyActive: 720, monthlyActive: 1640, transactions: 4580 },
    { month: 'Oct', dailyActive: 800, monthlyActive: 1790, transactions: 5120 }
  ];

  const currentData = platformGrowthData[platformGrowthData.length - 1];
  const previousData = platformGrowthData[platformGrowthData.length - 2];
  const userGrowth = ((currentData.totalUsers - previousData.totalUsers) / previousData.totalUsers * 100).toFixed(1);
  const aumGrowth = ((currentData.totalAUM - previousData.totalAUM) / previousData.totalAUM * 100).toFixed(1);

  const totalRevenue = revenueData[revenueData.length - 1];
  const monthlyRevenue = totalRevenue.subscriptions + totalRevenue.commissions + totalRevenue.fees;

  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">
          <i className="fas fa-chart-line text-primary me-2"></i>
          Platform Analytics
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
            <div className="metric-value">{currentData.totalUsers.toLocaleString()}</div>
            <div className="metric-label">Total Users (+{userGrowth}%)</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">₹{currentData.totalAUM.toLocaleString()}</div>
            <div className="metric-label">Platform AUM (+{aumGrowth}%)</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">₹{monthlyRevenue.toLocaleString()}</div>
            <div className="metric-label">Monthly Revenue</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">{currentData.brokers}</div>
            <div className="metric-label">Active Brokers</div>
          </div>
        </div>
      </div>

      {/* Platform Growth Chart */}
      <div className="row mb-4">
        <div className="col-md-8">
          <div className="chart-container">
            <h5 className="chart-title">
              <i className="fas fa-chart-area text-primary me-2"></i>
              Platform Growth Overview
            </h5>
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={platformGrowthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => Number(value).toLocaleString()} />
                <Area 
                  type="monotone" 
                  dataKey="totalUsers" 
                  stackId="1"
                  stroke="#8884d8" 
                  fill="#8884d8" 
                  fillOpacity={0.6}
                  name="Total Users"
                />
                <Area 
                  type="monotone" 
                  dataKey="investors" 
                  stackId="2"
                  stroke="#82ca9d" 
                  fill="#82ca9d" 
                  fillOpacity={0.6}
                  name="Investors"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="col-md-4">
          <div className="chart-container">
            <h5 className="chart-title">
              <i className="fas fa-chart-pie text-success me-2"></i>
              Fund Category Distribution
            </h5>
            <ResponsiveContainer width="100%" height={350}>
              <PieChart>
                <Pie
                  data={fundCategoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="aum"
                >
                  {fundCategoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `₹${Number(value).toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Revenue and Engagement Charts */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="chart-container">
            <h5 className="chart-title">
              <i className="fas fa-money-bill-wave text-warning me-2"></i>
              Revenue Breakdown
            </h5>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `₹${Number(value).toLocaleString()}`} />
                <Bar dataKey="subscriptions" stackId="a" fill="#8884d8" name="Subscriptions" />
                <Bar dataKey="commissions" stackId="a" fill="#82ca9d" name="Commissions" />
                <Bar dataKey="fees" stackId="a" fill="#ffc658" name="Fees" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="col-md-6">
          <div className="chart-container">
            <h5 className="chart-title">
              <i className="fas fa-users text-info me-2"></i>
              User Engagement Metrics
            </h5>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={userEngagementData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="dailyActive" stroke="#8884d8" strokeWidth={3} name="Daily Active" />
                <Line type="monotone" dataKey="monthlyActive" stroke="#82ca9d" strokeWidth={2} name="Monthly Active" />
                <Line type="monotone" dataKey="transactions" stroke="#ffc658" strokeWidth={2} name="Transactions" />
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
                <i className="fas fa-chart-bar text-primary me-2"></i>
                Fund Category Performance
              </h5>
            </div>
            <div className="table-responsive">
              <table className="table modern-table mb-0">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>AUM</th>
                    <th>Users</th>
                    <th>Avg Investment</th>
                  </tr>
                </thead>
                <tbody>
                  {fundCategoryData.map((category, index) => (
                    <tr key={index}>
                      <td className="fw-bold">{category.category}</td>
                      <td>₹{category.aum.toLocaleString()}</td>
                      <td>{category.users.toLocaleString()}</td>
                      <td>₹{Math.round(category.aum / category.users).toLocaleString()}</td>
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
                <i className="fas fa-trending-up text-success me-2"></i>
                Growth Metrics
              </h5>
            </div>
            <div className="table-responsive">
              <table className="table modern-table mb-0">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th>Current</th>
                    <th>Previous</th>
                    <th>Growth</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="fw-bold">Total Users</td>
                    <td>{currentData.totalUsers.toLocaleString()}</td>
                    <td>{previousData.totalUsers.toLocaleString()}</td>
                    <td className="text-success">+{userGrowth}%</td>
                  </tr>
                  <tr>
                    <td className="fw-bold">Platform AUM</td>
                    <td>₹{currentData.totalAUM.toLocaleString()}</td>
                    <td>₹{previousData.totalAUM.toLocaleString()}</td>
                    <td className="text-success">+{aumGrowth}%</td>
                  </tr>
                  <tr>
                    <td className="fw-bold">Active Brokers</td>
                    <td>{currentData.brokers}</td>
                    <td>{previousData.brokers}</td>
                    <td className="text-success">+{((currentData.brokers - previousData.brokers) / previousData.brokers * 100).toFixed(1)}%</td>
                  </tr>
                  <tr>
                    <td className="fw-bold">Monthly Revenue</td>
                    <td>₹{monthlyRevenue.toLocaleString()}</td>
                    <td>₹{(revenueData[revenueData.length - 2].subscriptions + revenueData[revenueData.length - 2].commissions + revenueData[revenueData.length - 2].fees).toLocaleString()}</td>
                    <td className="text-success">+15.2%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Platform Insights */}
      <div className="row">
        <div className="col-md-4">
          <div className="enhanced-card p-4">
            <h5 className="mb-3">
              <i className="fas fa-lightbulb text-warning me-2"></i>
              Platform Insights
            </h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <i className="fas fa-arrow-up text-success me-2"></i>
                User base grew by {userGrowth}% this month
              </li>
              <li className="mb-2">
                <i className="fas fa-chart-line text-primary me-2"></i>
                AUM growth accelerating (+{aumGrowth}%)
              </li>
              <li className="mb-2">
                <i className="fas fa-users text-info me-2"></i>
                Daily active users increased by 25%
              </li>
              <li className="mb-2">
                <i className="fas fa-money-bill-wave text-success me-2"></i>
                Revenue up 15.2% month-over-month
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
                <i className="fas fa-mobile text-info me-2"></i>
                Mobile app adoption at 65%
              </li>
              <li className="mb-2">
                <i className="fas fa-graduation-cap text-warning me-2"></i>
                Expand educational content
              </li>
              <li className="mb-2">
                <i className="fas fa-handshake text-success me-2"></i>
                Partner with more AMCs
              </li>
              <li className="mb-2">
                <i className="fas fa-robot text-primary me-2"></i>
                Enhance AI recommendations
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
                <i className="fas fa-server text-warning me-2"></i>
                Scale infrastructure for growth
              </li>
              <li className="mb-2">
                <i className="fas fa-shield-alt text-info me-2"></i>
                Enhance security measures
              </li>
              <li className="mb-2">
                <i className="fas fa-headset text-primary me-2"></i>
                Expand customer support team
              </li>
              <li className="mb-2">
                <i className="fas fa-chart-bar text-success me-2"></i>
                Implement advanced analytics
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminAnalyticsPage;