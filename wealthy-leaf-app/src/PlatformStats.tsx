import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const userGrowthData = [
  { month: 'Jan', users: 650, revenue: 45000 },
  { month: 'Feb', users: 590, revenue: 52000 },
  { month: 'Mar', users: 800, revenue: 48000 },
  { month: 'Apr', users: 810, revenue: 61000 },
  { month: 'May', users: 560, revenue: 55000 },
  { month: 'Jun', users: 550, revenue: 67000 }
];

const PlatformStats = () => {
  return (
    <div className="row">
      <div className="col-md-8">
        <div className="chart-container">
          <h5 className="chart-title">
            <i className="fas fa-chart-line text-primary me-2"></i>
            User Growth Trend
          </h5>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="users" 
                stroke="#00d4aa" 
                strokeWidth={3}
                name="New Users"
              />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#51cf66" 
                strokeWidth={2}
                name="Revenue (₹)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="col-md-4">
        <div className="enhanced-card p-4">
          <h5 className="mb-3">
            <i className="fas fa-chart-bar text-success me-2"></i>
            Platform Metrics
          </h5>
          <div className="mb-3">
            <div className="d-flex justify-content-between">
              <span>Total AUM</span>
              <strong>₹245 Cr</strong>
            </div>
          </div>
          <div className="mb-3">
            <div className="d-flex justify-content-between">
              <span>Monthly Volume</span>
              <strong>₹56 Cr</strong>
            </div>
          </div>
          <div className="mb-3">
            <div className="d-flex justify-content-between">
              <span>Active Users</span>
              <strong>2,020</strong>
            </div>
          </div>
          <div className="mb-3">
            <div className="d-flex justify-content-between">
              <span>Revenue (MTD)</span>
              <strong>₹12.5 L</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlatformStats;