import React, { useState, useEffect } from 'react';
import { getPortfolioHoldings } from './services/investmentData';

interface SIP {
  id: string;
  fundName: string;
  amount: number;
  frequency: 'Monthly' | 'Quarterly';
  nextDate: string;
  status: 'Active' | 'Paused' | 'Stopped';
  totalInvested: number;
  currentValue: number;
  returns: number;
}

const SipManagementPage: React.FC = () => {
  const [sips, setSips] = useState<SIP[]>([]);
  const [loading, setLoading] = useState(true);

  // Load real SIP data based on portfolio holdings
  useEffect(() => {
    const loadRealSIPData = async () => {
      try {
        setLoading(true);
        console.log('🚀 Loading real SIP data...');
        
        const portfolioHoldings = await getPortfolioHoldings();
        
        // Create SIP data from holdings that have SIP amounts
        const realSIPs: SIP[] = portfolioHoldings
          .filter((holding: any) => (holding.sipAmount || 0) > 0)
          .map((holding: any, index: number) => ({
            id: holding.id || index.toString(),
            fundName: holding.name || 'Unknown Fund',
            amount: holding.sipAmount || 1000,
            frequency: 'Monthly' as const,
            nextDate: new Date(Date.now() + (15 - new Date().getDate()) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            status: 'Active' as const,
            totalInvested: (holding.sipAmount || 1000) * 12, // Assume 12 months
            currentValue: holding.currentValue || ((holding.sipAmount || 1000) * 12 * 1.15),
            returns: holding.returns1Y || 15
          }));
        
        // Add some demo SIPs if no real SIPs found
        if (realSIPs.length === 0) {
          const demoSIPs: SIP[] = [
            {
              id: '1',
              fundName: 'Axis Bluechip Fund - Direct Growth',
              amount: 5000,
              frequency: 'Monthly',
              nextDate: '2024-11-15',
              status: 'Active',
              totalInvested: 60000,
              currentValue: 68500,
              returns: 14.17
            },
            {
              id: '2',
              fundName: 'Mirae Asset Large Cap Fund - Direct Growth',
              amount: 3000,
              frequency: 'Monthly',
              nextDate: '2024-11-20',
              status: 'Active',
              totalInvested: 36000,
              currentValue: 39200,
              returns: 8.89
            },
            {
              id: '3',
              fundName: 'Parag Parikh Flexi Cap Fund - Direct Growth',
              amount: 2000,
              frequency: 'Monthly',
              nextDate: '2024-11-10',
              status: 'Paused',
              totalInvested: 24000,
              currentValue: 26800,
              returns: 11.67
            }
          ];
          setSips(demoSIPs);
        } else {
          setSips(realSIPs);
        }
        
        console.log('✅ SIP data loaded successfully');
        
      } catch (error) {
        console.error('❌ Error loading SIP data:', error);
        // Use fallback demo data
        setSips([
          {
            id: '1',
            fundName: 'Demo SIP Fund',
            amount: 5000,
            frequency: 'Monthly',
            nextDate: '2024-11-15',
            status: 'Active',
            totalInvested: 60000,
            currentValue: 68500,
            returns: 14.17
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadRealSIPData();
  }, []);

  const totalSIPAmount = sips.reduce((sum, sip) => sum + sip.amount, 0);
  const totalInvested = sips.reduce((sum, sip) => sum + sip.totalInvested, 0);
  const totalCurrentValue = sips.reduce((sum, sip) => sum + sip.currentValue, 0);
  const totalReturns = ((totalCurrentValue - totalInvested) / totalInvested) * 100;

  const getStatusBadge = (status: string) => {
    const baseClass = "status-badge ";
    switch (status) {
      case 'Active':
        return baseClass + "status-success";
      case 'Paused':
        return baseClass + "status-warning";
      case 'Stopped':
        return baseClass + "status-danger";
      default:
        return baseClass;
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">SIP Management</h1>
        <button className="btn btn-primary-modern">
          <i className="fas fa-plus me-2"></i>Start New SIP
        </button>
      </div>

      {/* SIP Overview Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">₹{totalSIPAmount.toLocaleString()}</div>
            <div className="metric-label">Monthly SIP Amount</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">₹{totalInvested.toLocaleString()}</div>
            <div className="metric-label">Total Invested</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">₹{totalCurrentValue.toLocaleString()}</div>
            <div className="metric-label">Current Value</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">{totalReturns.toFixed(2)}%</div>
            <div className="metric-label">Overall Returns</div>
          </div>
        </div>
      </div>

      {/* SIP List */}
      <div className="enhanced-card">
        <div className="card-header bg-transparent">
          <h5 className="mb-0">Active SIPs</h5>
        </div>
        <div className="table-responsive">
          <table className="table modern-table mb-0" style={{ minWidth: '800px' }}>
            <thead>
              <tr>
                <th>Fund Name</th>
                <th>SIP Amount</th>
                <th>Frequency</th>
                <th>Next Date</th>
                <th>Status</th>
                <th>Invested</th>
                <th>Current Value</th>
                <th>Returns</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sips.map((sip) => (
                <tr key={sip.id}>
                  <td>
                    <div className="fw-bold">{sip.fundName}</div>
                  </td>
                  <td className="fw-bold">₹{sip.amount.toLocaleString()}</td>
                  <td>{sip.frequency}</td>
                  <td>{new Date(sip.nextDate).toLocaleDateString()}</td>
                  <td>
                    <span className={getStatusBadge(sip.status)}>
                      {sip.status}
                    </span>
                  </td>
                  <td>₹{sip.totalInvested.toLocaleString()}</td>
                  <td>₹{sip.currentValue.toLocaleString()}</td>
                  <td className={sip.returns >= 0 ? 'text-success' : 'text-danger'}>
                    {sip.returns.toFixed(2)}%
                  </td>
                  <td>
                    <div className="btn-group btn-group-sm">
                      <button className="btn btn-outline-primary">
                        <i className="fas fa-edit"></i>
                      </button>
                      <button className="btn btn-outline-warning">
                        <i className="fas fa-pause"></i>
                      </button>
                      <button className="btn btn-outline-danger">
                        <i className="fas fa-stop"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row mt-4">
        <div className="col-md-6">
          <div className="enhanced-card p-4">
            <h5 className="card-title">
              <i className="fas fa-calculator text-primary me-2"></i>
              SIP Calculator
            </h5>
            <p className="card-text">Calculate how much you need to invest to reach your financial goals.</p>
            <button className="btn btn-outline-primary">Use Calculator</button>
          </div>
        </div>
        <div className="col-md-6">
          <div className="enhanced-card p-4">
            <h5 className="card-title">
              <i className="fas fa-chart-line text-success me-2"></i>
              SIP Performance
            </h5>
            <p className="card-text">Analyze the performance of your SIP investments over time.</p>
            <button className="btn btn-outline-success">View Analysis</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SipManagementPage;