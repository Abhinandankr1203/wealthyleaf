import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const portfolioConcentrationData = [
  { name: 'Large Cap Funds', value: 30, color: '#00d4aa' },
  { name: 'Mid Cap Funds', value: 25, color: '#51cf66' },
  { name: 'Small Cap Funds', value: 15, color: '#ffd43b' },
  { name: 'ELSS Funds', value: 10, color: '#ff6b6b' },
  { name: 'Debt Funds', value: 20, color: '#9966ff' }
];

const riskAnalysisData = [
  { name: 'Low Risk', value: 20, color: '#51cf66' },
  { name: 'Medium Risk', value: 50, color: '#ffd43b' },
  { name: 'High Risk', value: 30, color: '#ff6b6b' }
];

const ClientAnalytics = () => {
  return (
    <div className="row mt-4">
      <div className="col-md-6">
        <div className="enhanced-card p-4">
          <h5 className="mb-3">
            <i className="fas fa-chart-pie text-primary me-2"></i>
            Fund Category Distribution
          </h5>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={portfolioConcentrationData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {portfolioConcentrationData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="col-md-6">
        <div className="enhanced-card p-4">
          <h5 className="mb-3">
            <i className="fas fa-shield-alt text-warning me-2"></i>
            Risk Analysis
          </h5>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={riskAnalysisData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {riskAnalysisData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value}%`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ClientAnalytics;