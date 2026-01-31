
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { RiskProfile } from './AiAdvisorPage';

interface RecommendedPortfolioProps {
  profile: RiskProfile;
  onStartOver: () => void;
}

const portfolioData = {
  Conservative: {
    allocation: [
      { name: 'Equity', value: 20 },
      { name: 'Debt', value: 70 },
      { name: 'Other', value: 10 },
    ],
    funds: ['Example Debt Fund', 'Example Conservative Hybrid Fund'],
  },
  Moderate: {
    allocation: [
      { name: 'Equity', value: 50 },
      { name: 'Debt', value: 40 },
      { name: 'Other', value: 10 },
    ],
    funds: ['Example Balanced Fund', 'Example Flexi Cap Fund'],
  },
  Aggressive: {
    allocation: [
      { name: 'Equity', value: 80 },
      { name: 'Debt', value: 15 },
      { name: 'Other', value: 5 },
    ],
    funds: ['Example Growth Fund', 'Example Tech Fund', 'Example Small Cap Fund'],
  },
};

const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

const RecommendedPortfolio = ({ profile, onStartOver }: RecommendedPortfolioProps) => {
  if (!profile) return null;

  const { allocation, funds } = portfolioData[profile];

  return (
    <div>
      <h2>Your Risk Profile: <span className="text-primary">{profile}</span></h2>
      <p>Based on your answers, we recommend the following portfolio for you.</p>

      <div className="row mt-4">
        <div className="col-md-6">
          <h5>Asset Allocation</h5>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={allocation} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} fill="#8884d8" label>
                  {allocation.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="col-md-6">
          <h5>Recommended Funds</h5>
          <ul className="list-group">
            {funds.map((fund, index) => (
              <li key={index} className="list-group-item">{fund}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4">
        <button className="btn btn-primary me-2">Invest Now</button>
        <button className="btn btn-secondary" onClick={onStartOver}>Start Over</button>
      </div>
    </div>
  );
};

export default RecommendedPortfolio;
