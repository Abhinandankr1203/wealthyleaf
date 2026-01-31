import React from 'react';
import { useParams } from 'react-router-dom';
import { brokerClients, portfolioPerformance } from './services/investmentData';
import PortfolioPerformanceChart from './PortfolioPerformanceChart';
import PortfolioChart from './PortfolioChart';
import PortfolioTable from './PortfolioTable';
import ClientAnalytics from './ClientAnalytics';

const ClientDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const client = brokerClients.find(c => c.id === parseInt(id || ''));

  if (!client) {
    return <div className="p-6 text-red-500">Client not found</div>;
  }

  const portfolioValue = client.portfolioHoldings.reduce((acc, holding) => acc + holding.totalValue, 0);
  const totalPL = client.portfolioHoldings.reduce((acc, holding) => acc + holding.pl, 0);
  const totalPLPercentage = (totalPL / (portfolioValue - totalPL)) * 100;


  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">{client.name}'s Dashboard</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-1 bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4">Client Details</h2>
          <p><strong>Email:</strong> {client.email}</p>
          <p><strong>Join Date:</strong> {client.joinDate}</p>
          <p><strong>Risk Profile:</strong> {client.riskProfile}</p>
          <p><strong>Total AUM:</strong> ${client.totalAUM.toLocaleString()}</p>
        </div>
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Portfolio Value</h2>
            <div className="text-5xl font-bold">${portfolioValue.toLocaleString()}</div>
            <div className={`text-2xl font-semibold ${totalPL >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {totalPL >= 0 ? '+' : ''}${totalPL.toLocaleString()} ({totalPLPercentage.toFixed(2)}%)
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Portfolio Performance</h2>
            <PortfolioPerformanceChart data={portfolioPerformance} />
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Asset Allocation</h2>
            <PortfolioChart data={client.assetAllocation} />
        </div>
      </div>

      <ClientAnalytics />

      <div className="bg-white p-6 rounded-lg shadow-md mt-6">
        <h2 className="text-2xl font-semibold mb-4">Portfolio Holdings</h2>
        <PortfolioTable holdings={client.portfolioHoldings} />
      </div>
    </div>
  );
};

export default ClientDetailsPage;
