import React from 'react';

interface Holding {
  id: string;
  name: string;
  quantity: number;
  avgBuyPrice: number;
  currentPrice: number;
  dayChange: number;
  totalValue: number;
  pl: number;
}

interface PortfolioTableProps {
  holdings: Holding[];
}

const PortfolioTable: React.FC<PortfolioTableProps> = ({ holdings }) => {
  return (
    <div className="table-responsive">
      <table className="table table-striped table-sm">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Quantity</th>
            <th scope="col">Avg. Buy Price</th>
            <th scope="col">Current Price</th>
            <th scope="col">Day's Change</th>
            <th scope="col">Total Value</th>
            <th scope="col">P/L</th>
          </tr>
        </thead>
        <tbody>
          {holdings.map((holding: Holding) => (
            <tr key={holding.id}>
              <td>{holding.name}</td>
              <td>{holding.quantity}</td>
              <td>₹{holding.avgBuyPrice.toLocaleString()}</td>
              <td>₹{holding.currentPrice.toLocaleString()}</td>
              <td className={holding.dayChange >= 0 ? 'text-success' : 'text-danger'}>
                {holding.dayChange >= 0 ? '+' : ''}₹{holding.dayChange.toLocaleString()}
              </td>
              <td>₹{holding.totalValue.toLocaleString()}</td>
              <td className={holding.pl >= 0 ? 'text-success' : 'text-danger'}>
                {holding.pl >= 0 ? '+' : ''}₹{holding.pl.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PortfolioTable;