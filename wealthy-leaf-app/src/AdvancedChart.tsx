import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { portfolioPerformance } from './services/investmentData';

interface AdvancedChartProps {
  data?: any[];
  width?: number;
  ratio?: number;
  type?: 'svg' | 'hybrid';
}

const AdvancedChart: React.FC<AdvancedChartProps> = () => {
  // Use portfolio performance data for the chart
  const chartData = portfolioPerformance.map(item => ({
    date: item.date,
    value: item.value,
    volume: Math.floor(Math.random() * 1000000) + 500000 // Mock volume data
  }));

  return (
    <div className="advanced-chart-container">
      <div className="chart-container mb-4">
        <h5 className="chart-title">Portfolio Performance</h5>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip formatter={(value) => `₹${Number(value).toLocaleString()}`} />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#00d4aa" 
              fill="#00d4aa" 
              fillOpacity={0.3}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <div className="chart-container">
        <h5 className="chart-title">Trading Volume</h5>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip formatter={(value) => Number(value).toLocaleString()} />
            <Area 
              type="monotone" 
              dataKey="volume" 
              stroke="#51cf66" 
              fill="#51cf66" 
              fillOpacity={0.3}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AdvancedChart;