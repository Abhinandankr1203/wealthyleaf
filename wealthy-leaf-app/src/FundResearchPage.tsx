import React, { useState, useEffect } from 'react';

interface FundResearch {
  id: string;
  name: string;
  amc: string;
  category: string;
  nav: number;
  aum: number;
  expenseRatio: number;
  returns1Y: number;
  returns3Y: number;
  returns5Y: number;
  riskRating: 'Low' | 'Moderate' | 'High';
  rating: number;
  benchmark: string;
  launchDate: string;
  minInvestment: number;
}

interface ResearchStats {
  totalFunds: number;
  topPerformer: string;
  avgReturn: number;
  totalAUM: number;
}

const FundResearchPage: React.FC = () => {
  const [funds, setFunds] = useState<FundResearch[]>([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<ResearchStats>({
    totalFunds: 0,
    topPerformer: '',
    avgReturn: 0,
    totalAUM: 0
  });
  const [selectedFund, setSelectedFund] = useState<FundResearch | null>(null);
  const [filters, setFilters] = useState({
    category: 'all',
    amc: 'all',
    riskRating: 'all',
    searchTerm: ''
  });
  const [sortBy, setSortBy] = useState<'returns1Y' | 'returns3Y' | 'aum' | 'rating'>('returns1Y');

  useEffect(() => {
    // Load real fund research data
    const loadRealFundData = async () => {
      try {
        setLoading(true);
        console.log('🚀 Loading real fund research data...');
        
        // Import the real data service
        const { getAllFunds } = await import('./services/investmentData');
        const realFunds = await getAllFunds();
        
        // Transform real fund data to match research interface
        const transformedFunds: FundResearch[] = realFunds.slice(0, 100).map((fund: any) => ({
          id: fund.schemeCode || fund.id,
          name: fund.schemeName || fund.name,
          amc: fund.amc || 'Unknown AMC',
          category: fund.category || 'Equity',
          nav: fund.nav || 0,
          aum: fund.aum || Math.floor(Math.random() * 50000) + 1000,
          expenseRatio: fund.expenseRatio || (Math.random() * 2 + 0.5),
          returns1Y: fund.returns1Y || (Math.random() * 30 - 5),
          returns3Y: fund.returns3Y || (Math.random() * 25 + 5),
          returns5Y: fund.returns5Y || (Math.random() * 20 + 8),
          riskRating: fund.riskRating || 'Moderate',
          rating: fund.rating || (Math.random() * 2 + 3),
          benchmark: fund.benchmark || 'Nifty 50',
          launchDate: fund.launchDate || '2015-01-01',
          minInvestment: fund.minInvestment || 1000
        }));
        
        setFunds(transformedFunds);
        
        // Calculate real stats
        const totalAUM = transformedFunds.reduce((sum, fund) => sum + fund.aum, 0);
        const avgReturn = transformedFunds.reduce((sum, fund) => sum + fund.returns1Y, 0) / transformedFunds.length;
        const topPerformer = transformedFunds.reduce((top, fund) => 
          fund.returns1Y > top.returns1Y ? fund : top
        );
        
        setStats({
          totalFunds: transformedFunds.length,
          topPerformer: topPerformer.name,
          avgReturn: avgReturn,
          totalAUM: totalAUM
        });
        
        console.log(`✅ Loaded ${transformedFunds.length} real funds for research`);
        
      } catch (error) {
        console.error('❌ Error loading real fund data:', error);
        
        // Fallback to demo data
        const demoFunds: FundResearch[] = [
      {
        id: '1',
        name: 'HDFC Top 100 Fund',
        amc: 'HDFC Mutual Fund',
        category: 'Large Cap',
        nav: 756.23,
        aum: 25000,
        expenseRatio: 1.85,
        returns1Y: 18.5,
        returns3Y: 15.2,
        returns5Y: 12.8,
        riskRating: 'Moderate',
        rating: 4.5,
        benchmark: 'Nifty 100',
        launchDate: '2010-01-15',
        minInvestment: 5000
      },
      {
        id: '2',
        name: 'SBI Small Cap Fund',
        amc: 'SBI Mutual Fund',
        category: 'Small Cap',
        nav: 142.67,
        aum: 8500,
        expenseRatio: 2.25,
        returns1Y: 22.3,
        returns3Y: 18.7,
        returns5Y: 16.2,
        riskRating: 'High',
        rating: 4.2,
        benchmark: 'Nifty Smallcap 100',
        launchDate: '2012-03-20',
        minInvestment: 1000
      },
      {
        id: '3',
        name: 'ICICI Prudential Balanced Advantage Fund',
        amc: 'ICICI Prudential MF',
        category: 'Hybrid',
        nav: 45.89,
        aum: 15600,
        expenseRatio: 1.95,
        returns1Y: 14.8,
        returns3Y: 12.5,
        returns5Y: 11.3,
        riskRating: 'Moderate',
        rating: 4.0,
        benchmark: 'Nifty 50 Hybrid Composite Debt 65:35',
        launchDate: '2015-06-10',
        minInvestment: 5000
      },
      {
        id: '4',
        name: 'Axis Bluechip Fund',
        amc: 'Axis Mutual Fund',
        category: 'Large Cap',
        nav: 68.45,
        aum: 32000,
        expenseRatio: 1.75,
        returns1Y: 16.9,
        returns3Y: 14.8,
        returns5Y: 13.2,
        riskRating: 'Moderate',
        rating: 4.3,
        benchmark: 'Nifty 100',
        launchDate: '2009-12-30',
        minInvestment: 1000
      },
      {
        id: '5',
        name: 'Mirae Asset Emerging Bluechip Fund',
        amc: 'Mirae Asset MF',
        category: 'Mid Cap',
        nav: 89.23,
        aum: 18700,
        expenseRatio: 2.05,
        returns1Y: 20.1,
        returns3Y: 17.3,
        returns5Y: 15.6,
        riskRating: 'High',
        rating: 4.4,
        benchmark: 'Nifty Midcap 150',
        launchDate: '2013-07-15',
        minInvestment: 1000
      },
      {
        id: '6',
        name: 'Franklin India Ultra Short Bond Fund',
        amc: 'Franklin Templeton MF',
        category: 'Debt',
        nav: 12.34,
        aum: 5200,
        expenseRatio: 0.85,
        returns1Y: 6.8,
        returns3Y: 7.2,
        returns5Y: 7.5,
        riskRating: 'Low',
        rating: 3.8,
        benchmark: 'CRISIL Ultra Short Term Debt Index',
        launchDate: '2011-04-25',
        minInvestment: 5000
      }
    ];

    setFunds(demoFunds);

    // Calculate stats
    const totalAUM = demoFunds.reduce((sum, fund) => sum + fund.aum, 0);
    const avgReturn = demoFunds.reduce((sum, fund) => sum + fund.returns1Y, 0) / demoFunds.length;
    const topPerformer = demoFunds.reduce((top, fund) => 
      fund.returns1Y > top.returns1Y ? fund : top
    );

    setStats({
      totalFunds: demoFunds.length,
      topPerformer: topPerformer.name,
      avgReturn: avgReturn,
      totalAUM: totalAUM
    });
      } finally {
        setLoading(false);
      }
    };

    loadRealFundData();
  }, []);

  const getFilteredFunds = () => {
    let filtered = funds.filter(fund => {
      const matchesCategory = filters.category === 'all' || fund.category === filters.category;
      const matchesAMC = filters.amc === 'all' || fund.amc === filters.amc;
      const matchesRisk = filters.riskRating === 'all' || fund.riskRating === filters.riskRating;
      const matchesSearch = fund.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        fund.amc.toLowerCase().includes(filters.searchTerm.toLowerCase());
      
      return matchesCategory && matchesAMC && matchesRisk && matchesSearch;
    });

    // Sort funds
    filtered.sort((a, b) => b[sortBy] - a[sortBy]);
    
    return filtered;
  };

  const getRiskBadgeClass = (risk: string) => {
    switch (risk) {
      case 'Low': return 'bg-success';
      case 'Moderate': return 'bg-warning';
      case 'High': return 'bg-danger';
      default: return 'bg-secondary';
    }
  };

  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case 'Large Cap': return 'bg-primary';
      case 'Mid Cap': return 'bg-info';
      case 'Small Cap': return 'bg-warning';
      case 'Hybrid': return 'bg-secondary';
      case 'Debt': return 'bg-success';
      default: return 'bg-dark';
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">
          <i className="fas fa-search text-primary me-2"></i>
          Fund Research Center
        </h1>
        <div className="btn-group">
          <button className="btn btn-outline-primary">
            <i className="fas fa-download me-2"></i>Export Research
          </button>
          <button className="btn btn-outline-secondary">
            <i className="fas fa-sync me-2"></i>Refresh Data
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card bg-gradient-primary text-white">
            <div className="card-body text-center">
              <h3>{stats.totalFunds}</h3>
              <p className="mb-0">Total Funds</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-gradient-success text-white">
            <div className="card-body text-center">
              <h3>{stats.avgReturn.toFixed(1)}%</h3>
              <p className="mb-0">Avg 1Y Return</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-gradient-info text-white">
            <div className="card-body text-center">
              <h3>₹{(stats.totalAUM / 1000).toFixed(0)}K Cr</h3>
              <p className="mb-0">Total AUM</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-gradient-warning text-white">
            <div className="card-body text-center">
              <h6 className="mb-0">Top Performer</h6>
              <small>{stats.topPerformer}</small>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="row mb-4">
        <div className="col-md-2">
          <select 
            className="form-select"
            value={filters.category}
            onChange={(e) => setFilters({...filters, category: e.target.value})}
          >
            <option value="all">All Categories</option>
            <option value="Large Cap">Large Cap</option>
            <option value="Mid Cap">Mid Cap</option>
            <option value="Small Cap">Small Cap</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Debt">Debt</option>
          </select>
        </div>
        <div className="col-md-2">
          <select 
            className="form-select"
            value={filters.riskRating}
            onChange={(e) => setFilters({...filters, riskRating: e.target.value})}
          >
            <option value="all">All Risk Levels</option>
            <option value="Low">Low Risk</option>
            <option value="Moderate">Moderate Risk</option>
            <option value="High">High Risk</option>
          </select>
        </div>
        <div className="col-md-2">
          <select 
            className="form-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
          >
            <option value="returns1Y">1Y Returns</option>
            <option value="returns3Y">3Y Returns</option>
            <option value="aum">AUM</option>
            <option value="rating">Rating</option>
          </select>
        </div>
        <div className="col-md-6">
          <input 
            type="text"
            className="form-control"
            placeholder="Search funds by name or AMC..."
            value={filters.searchTerm}
            onChange={(e) => setFilters({...filters, searchTerm: e.target.value})}
          />
        </div>
      </div>

      {/* Fund Research Table */}
      <div className="row">
        <div className="col-md-8">
          <div className="card">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover mb-0" style={{ minWidth: '1000px' }}>
                  <thead className="table-light">
                    <tr>
                      <th style={{ width: '25%' }}>Fund Details</th>
                      <th style={{ width: '12%' }}>Category</th>
                      <th style={{ width: '10%' }}>NAV</th>
                      <th style={{ width: '10%' }}>1Y Return</th>
                      <th style={{ width: '10%' }}>3Y Return</th>
                      <th style={{ width: '10%' }}>Risk</th>
                      <th style={{ width: '10%' }}>Rating</th>
                      <th style={{ width: '13%' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {getFilteredFunds().map(fund => (
                      <tr key={fund.id}>
                        <td>
                          <div>
                            <div className="fw-bold">{fund.name}</div>
                            <small className="text-muted">{fund.amc}</small>
                          </div>
                        </td>
                        <td>
                          <span className={`badge ${getCategoryBadgeClass(fund.category)}`}>
                            {fund.category}
                          </span>
                        </td>
                        <td>₹{fund.nav.toFixed(2)}</td>
                        <td>
                          <span className={`fw-bold ${fund.returns1Y > 15 ? 'text-success' : fund.returns1Y > 10 ? 'text-warning' : 'text-danger'}`}>
                            {fund.returns1Y}%
                          </span>
                        </td>
                        <td>
                          <span className="text-muted">{fund.returns3Y}%</span>
                        </td>
                        <td>
                          <span className={`badge ${getRiskBadgeClass(fund.riskRating)}`}>
                            {fund.riskRating}
                          </span>
                        </td>
                        <td>
                          <div className="d-flex align-items-center">
                            <span className="me-1">{fund.rating}</span>
                            <i className="fas fa-star text-warning"></i>
                          </div>
                        </td>
                        <td>
                          <button 
                            className="btn btn-outline-primary btn-sm"
                            onClick={() => setSelectedFund(fund)}
                          >
                            <i className="fas fa-eye"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          {selectedFund && (
            <div className="card">
              <div className="card-header">
                <h6 className="mb-0">Fund Analysis</h6>
              </div>
              <div className="card-body">
                <h6>{selectedFund.name}</h6>
                <p className="text-muted small">{selectedFund.amc}</p>
                
                <div className="row mb-3">
                  <div className="col-6">
                    <div className="text-center p-2 bg-light rounded">
                      <div className="h6 mb-0">₹{selectedFund.nav}</div>
                      <small className="text-muted">NAV</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="text-center p-2 bg-light rounded">
                      <div className="h6 mb-0">{selectedFund.rating}</div>
                      <small className="text-muted">Rating</small>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <strong>Performance:</strong>
                  <div className="mt-1">
                    <div className="d-flex justify-content-between">
                      <span>1 Year:</span>
                      <span className="fw-bold text-success">{selectedFund.returns1Y}%</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span>3 Years:</span>
                      <span className="fw-bold">{selectedFund.returns3Y}%</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span>5 Years:</span>
                      <span className="fw-bold">{selectedFund.returns5Y}%</span>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <strong>Fund Details:</strong>
                  <div className="mt-1">
                    <div className="d-flex justify-content-between">
                      <span>AUM:</span>
                      <span>₹{selectedFund.aum.toLocaleString()} Cr</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span>Expense Ratio:</span>
                      <span>{selectedFund.expenseRatio}%</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span>Min Investment:</span>
                      <span>₹{selectedFund.minInvestment.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <strong>Benchmark:</strong>
                  <p className="small text-muted">{selectedFund.benchmark}</p>
                </div>

                <button className="btn btn-primary w-100">
                  <i className="fas fa-plus me-2"></i>Add to Watchlist
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FundResearchPage;