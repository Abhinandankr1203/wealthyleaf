import React, { useState, useEffect } from 'react';
import { getPortfolioHoldings, getAllFunds, getMarketSummary } from '../services/investmentData';

const RealDataTest: React.FC = () => {
  const [portfolioData, setPortfolioData] = useState<any[]>([]);
  const [allFunds, setAllFunds] = useState<any[]>([]);
  const [marketSummary, setMarketSummary] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRealData = async () => {
      try {
        setLoading(true);
        setError(null);

        console.log('🚀 Testing Real Data Integration...');

        // Test portfolio holdings
        const portfolio = await getPortfolioHoldings();
        setPortfolioData(portfolio);
        console.log('✅ Portfolio Holdings:', portfolio.length, 'funds loaded');

        // Test all funds
        const funds = await getAllFunds();
        setAllFunds(funds);
        console.log('✅ All Funds:', funds.length, 'funds loaded');

        // Test market summary
        const summary = await getMarketSummary();
        setMarketSummary(summary);
        console.log('✅ Market Summary:', summary);

        setLoading(false);
      } catch (err) {
        console.error('❌ Error testing real data:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
        setLoading(false);
      }
    };

    fetchRealData();
  }, []);

  if (loading) {
    return (
      <div className="card">
        <div className="card-body text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading real data...</span>
          </div>
          <p className="mt-3">Fetching real mutual fund data from AMFI...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card border-danger">
        <div className="card-body">
          <h5 className="card-title text-danger">❌ Real Data Integration Error</h5>
          <p className="card-text">{error}</p>
          <button 
            className="btn btn-outline-primary"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="row mb-4">
        <div className="col-12">
          <div className="card bg-success text-white">
            <div className="card-body">
              <h4 className="card-title">🎉 Real Data Integration Successful!</h4>
              <p className="card-text">WealthyLeaf is now connected to live mutual fund data from AMFI.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Market Summary */}
      {marketSummary && (
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="card bg-primary text-white">
              <div className="card-body text-center">
                <h3>{marketSummary.totalFunds}</h3>
                <p className="mb-0">Total Funds</p>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-success text-white">
              <div className="card-body text-center">
                <h3>{marketSummary.avgReturn.toFixed(1)}%</h3>
                <p className="mb-0">Avg Return</p>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card bg-info text-white">
              <div className="card-body">
                <h6>Top Performer</h6>
                <p className="mb-0">{marketSummary.topPerformer}</p>
                <small>Return: {marketSummary.topReturn}%</small>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Portfolio Holdings */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">📊 Real Portfolio Holdings ({portfolioData.length} funds)</h5>
            </div>
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Fund Name</th>
                      <th>AMC</th>
                      <th>Category</th>
                      <th>NAV</th>
                      <th>1Y Return</th>
                      <th>Risk</th>
                    </tr>
                  </thead>
                  <tbody>
                    {portfolioData.slice(0, 10).map((fund, index) => (
                      <tr key={fund.id || index}>
                        <td>
                          <div className="fw-bold">{fund.name}</div>
                          <small className="text-muted">Code: {fund.id}</small>
                        </td>
                        <td>{fund.amc}</td>
                        <td>
                          <span className="badge bg-primary">{fund.category}</span>
                        </td>
                        <td>₹{fund.currentPrice?.toFixed(2)}</td>
                        <td>
                          <span className={`fw-bold ${fund.returns1Y > 15 ? 'text-success' : 'text-warning'}`}>
                            {fund.returns1Y?.toFixed(1)}%
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${
                            fund.riskRating === 'Low' ? 'bg-success' : 
                            fund.riskRating === 'Moderate' ? 'bg-warning' : 'bg-danger'
                          }`}>
                            {fund.riskRating}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* All Funds Sample */}
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">🏦 All Available Funds ({allFunds.length} total)</h5>
            </div>
            <div className="card-body">
              <p className="text-muted">Showing first 20 funds from AMFI database:</p>
              <div className="row">
                {allFunds.slice(0, 20).map((fund, index) => (
                  <div key={fund.id || index} className="col-md-6 mb-2">
                    <div className="border rounded p-2">
                      <div className="fw-bold small">{fund.schemeName}</div>
                      <div className="d-flex justify-content-between">
                        <small className="text-muted">{fund.amc}</small>
                        <small className="text-primary">₹{fund.nav}</small>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {allFunds.length > 20 && (
                <div className="text-center mt-3">
                  <span className="badge bg-info">
                    +{allFunds.length - 20} more funds available
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Data Source Info */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="card bg-light">
            <div className="card-body">
              <h6>📡 Data Sources</h6>
              <ul className="mb-0">
                <li><strong>AMFI (Association of Mutual Funds in India)</strong> - Real NAV data</li>
                <li><strong>Free Public API</strong> - No API key required</li>
                <li><strong>Daily Updates</strong> - Data refreshed automatically</li>
                <li><strong>Zero Cost</strong> - Completely free integration</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RealDataTest;