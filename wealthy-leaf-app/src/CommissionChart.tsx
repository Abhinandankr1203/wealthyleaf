import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface CommissionData {
  date: string;
  commission: number;
}

interface CommissionChartProps {
  data: CommissionData[];
}

const CommissionChart: React.FC<CommissionChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="commission" fill="#8884d8" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default CommissionChart;