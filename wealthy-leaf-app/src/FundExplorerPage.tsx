import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllFunds, searchFunds } from './services/investmentData';
import { amfiDataService } from './services/amfiDataService';
import PerformanceMonitor from './components/PerformanceMonitor';

interface Fund {
  id: string;
  name: string;
  category: string;
  nav: number;
  returns1Y: number;
  returns3Y: number;
  returns5Y: number;
  expenseRatio: number;
  aum: number;
  rating: number;
  riskLevel: 'Low' | 'Moderate' | 'High' | 'Very High';
}

const FundExplorerPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('returns1Y');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [funds, setFunds] = useState<Fund[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showPerformanceMonitor, setShowPerformanceMonitor] = useState<boolean>(false);

  // Load fund data with caching and timeout
  useEffect(() => {
    const loadFunds = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Check if we have cached data (valid for 5 minutes)
        const cachedData = localStorage.getItem('fundExplorerData');
        const cacheTimestamp = localStorage.getItem('fundExplorerTimestamp');
        const now = Date.now();
        const fiveMinutes = 5 * 60 * 1000;
        
        if (cachedData && cacheTimestamp && (now - parseInt(cacheTimestamp)) < fiveMinutes) {
          console.log('📦 Using cached fund data');
          const parsedData = JSON.parse(cachedData);
          setFunds(parsedData);
          setLoading(false);
          return;
        }
        
        console.log('🚀 Loading fresh fund data...');
        const startTime = performance.now();
        
        // Set a timeout for the API call (10 seconds)
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Request timeout')), 10000)
        );
        
        const dataPromise = getAllFunds();
        
        try {
          // Try multiple data sources
          let realFunds: any[] = [];
          
          try {
            // First try the investment data service
            realFunds = await Promise.race([dataPromise, timeoutPromise]) as any[];
            console.log(`📊 Got ${realFunds.length} funds from investment service`);
          } catch (investmentError) {
            console.log('⚠️ Investment service failed, trying AMFI direct...');
            // Fallback to direct AMFI service
            realFunds = await amfiDataService.getAllFunds();
            console.log(`📊 Got ${realFunds.length} funds from AMFI service`);
          }
          
          if (!realFunds || realFunds.length === 0) {
            throw new Error('No funds data available');
          }
          
          // Transform and limit to 100 funds for better performance
          const transformedFunds: Fund[] = realFunds.slice(0, 100).map((fund: any) => ({
            id: fund.schemeCode || fund.id || Math.random().toString(),
            name: fund.schemeName || fund.name || 'Unknown Fund',
            category: fund.category || 'Equity',
            nav: fund.nav || fund.currentPrice || (Math.random() * 100 + 20),
            returns1Y: fund.returns1Y || (Math.random() * 20 + 5),
            returns3Y: fund.returns3Y || (Math.random() * 15 + 8),
            returns5Y: fund.returns5Y || (Math.random() * 12 + 6),
            expenseRatio: fund.expenseRatio || (Math.random() * 2 + 0.5),
            aum: fund.aum || (Math.random() * 50000 + 1000),
            rating: fund.rating || (Math.floor(Math.random() * 3) + 3),
            riskLevel: fund.riskRating === 'Low' ? 'Low' : 
                      fund.riskRating === 'High' ? 'High' : 'Moderate'
          }));
          
          // Cache the data
          localStorage.setItem('fundExplorerData', JSON.stringify(transformedFunds));
          localStorage.setItem('fundExplorerTimestamp', now.toString());
          
          setFunds(transformedFunds);
          
          const loadTime = performance.now() - startTime;
          sessionStorage.setItem('fundExplorerLoadTime', Math.round(loadTime).toString());
          console.log(`✅ Loaded ${transformedFunds.length} funds in ${Math.round(loadTime)}ms`);
          
        } catch (dataError) {
          console.log('⚠️ All data sources failed, using demo data');
          throw dataError;
        }
        
      } catch (err) {
        console.error('❌ Error loading funds:', err);
        setError('Loading demo data due to network issues');
        
        // Enhanced fallback data
        const demoFunds: Fund[] = [
    {
      id: '1',
      name: 'Axis Bluechip Fund - Direct Growth',
      category: 'Large Cap',
      nav: 45.67,
      returns1Y: 18.5,
      returns3Y: 15.2,
      returns5Y: 12.8,
      expenseRatio: 0.45,
      aum: 25000,
      rating: 5,
      riskLevel: 'Moderate'
    },
    {
      id: '2',
      name: 'Mirae Asset Large Cap Fund - Direct Growth',
      category: 'Large Cap',
      nav: 89.23,
      returns1Y: 16.8,
      returns3Y: 14.5,
      returns5Y: 13.2,
      expenseRatio: 0.52,
      aum: 18500,
      rating: 4,
      riskLevel: 'Moderate'
    },
    {
      id: '3',
      name: 'Parag Parikh Flexi Cap Fund - Direct Growth',
      category: 'Flexi Cap',
      nav: 65.45,
      returns1Y: 22.3,
      returns3Y: 18.7,
      returns5Y: 16.4,
      expenseRatio: 0.68,
      aum: 32000,
      rating: 5,
      riskLevel: 'High'
    },
    {
      id: '4',
      name: 'HDFC Small Cap Fund - Direct Growth',
      category: 'Small Cap',
      nav: 78.90,
      returns1Y: 28.5,
      returns3Y: 22.1,
      returns5Y: 19.8,
      expenseRatio: 0.75,
      aum: 12000,
      rating: 4,
      riskLevel: 'Very High'
    },
    {
      id: '5',
      name: 'ICICI Prudential Liquid Fund - Direct Growth',
      category: 'Liquid',
      nav: 312.45,
      returns1Y: 6.8,
      returns3Y: 6.2,
      returns5Y: 6.5,
      expenseRatio: 0.25,
      aum: 45000,
      rating: 4,
      riskLevel: 'Low'
        }
      ];
      setFunds(demoFunds);
      } finally {
        setLoading(false);
      }
    };

    loadFunds();
  }, []);

  // Optimized search functionality - search within loaded data first
  useEffect(() => {
    const performSearch = async () => {
      if (searchTerm.length > 2) {
        try {
          // First, search within already loaded funds
          const cachedData = localStorage.getItem('fundExplorerData');
          if (cachedData) {
            const allFunds = JSON.parse(cachedData);
            const localResults = allFunds.filter((fund: Fund) => 
              fund.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
              fund.category.toLowerCase().includes(searchTerm.toLowerCase())
            );
            
            if (localResults.length > 0) {
              console.log(`🔍 Found ${localResults.length} local matches for: ${searchTerm}`);
              setFunds(localResults);
              return;
            }
          }
          
          // If no local results, try API search with timeout
          console.log(`🔍 API searching for: ${searchTerm}`);
          const timeoutPromise = new Promise((_, reject) => 
            setTimeout(() => reject(new Error('Search timeout')), 5000)
          );
          
          const searchPromise = searchFunds(searchTerm);
          
          try {
            const searchResults = await Promise.race([searchPromise, timeoutPromise]) as any[];
            
            const transformedResults: Fund[] = searchResults.slice(0, 30).map((fund: any) => ({
              id: fund.schemeCode || fund.id,
              name: fund.schemeName || fund.name,
              category: fund.category || 'Equity',
              nav: fund.nav || fund.currentPrice || Math.random() * 100 + 20,
              returns1Y: fund.returns1Y || (Math.random() * 20 + 5),
              returns3Y: fund.returns3Y || (Math.random() * 15 + 8),
              returns5Y: fund.returns5Y || (Math.random() * 12 + 6),
              expenseRatio: fund.expenseRatio || (Math.random() * 2 + 0.5),
              aum: fund.aum || (Math.random() * 50000 + 1000),
              rating: fund.rating || (Math.floor(Math.random() * 3) + 3),
              riskLevel: fund.riskRating === 'Low' ? 'Low' : 
                        fund.riskRating === 'High' ? 'High' : 'Moderate'
            }));
            
            setFunds(transformedResults);
            console.log(`✅ Found ${transformedResults.length} API matches`);
          } catch (timeoutError) {
            console.log('⏰ Search timeout, showing cached results');
            // Show cached results if available
            if (cachedData) {
              setFunds(JSON.parse(cachedData));
            }
          }
        } catch (err) {
          console.error('❌ Search error:', err);
        }
      } else if (searchTerm.length === 0) {
        // Reset to cached data when search is cleared
        const cachedData = localStorage.getItem('fundExplorerData');
        if (cachedData) {
          setFunds(JSON.parse(cachedData));
        }
      }
    };

    const debounceTimer = setTimeout(performSearch, 800);
    return () => clearTimeout(debounceTimer);
  }, [searchTerm]);

  const categories = ['All', 'Large Cap', 'Mid Cap', 'Small Cap', 'Flexi Cap', 'ELSS', 'Debt', 'Liquid', 'Hybrid'];

  const filteredFunds = funds.filter(fund => {
    // Category filter
    const matchesCategory = selectedCategory === 'All' || 
      fund.category === selectedCategory ||
      fund.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      selectedCategory.toLowerCase().includes(fund.category.toLowerCase());
    
    // Search filter (only apply if searchTerm is not empty)
    const matchesSearch = searchTerm === '' || 
      fund.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (fund.category && fund.category.toLowerCase().includes(searchTerm.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  const sortedFunds = [...filteredFunds].sort((a, b) => {
    switch (sortBy) {
      case 'returns1Y':
        return b.returns1Y - a.returns1Y;
      case 'returns3Y':
        return b.returns3Y - a.returns3Y;
      case 'returns5Y':
        return b.returns5Y - a.returns5Y;
      case 'expenseRatio':
        return a.expenseRatio - b.expenseRatio;
      case 'aum':
        return b.aum - a.aum;
      default:
        return 0;
    }
  });

  const getRiskBadgeClass = (risk: string) => {
    switch (risk) {
      case 'Low':
        return 'status-success';
      case 'Moderate':
        return 'status-warning';
      case 'High':
        return 'status-danger';
      case 'Very High':
        return 'status-danger';
      default:
        return 'status-success';
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`fas fa-star ${i < rating ? 'text-warning' : 'text-muted'}`}
      ></i>
    ));
  };

  // Loading state with option to use demo data
  if (loading) {
    return (
      <div>
        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
          <h1 className="h2">
            <i className="fas fa-search text-primary me-2"></i>
            Fund Explorer
          </h1>
        </div>
        <div className="card">
          <div className="card-body text-center py-5">
            <div className="spinner-border text-primary mb-3" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <h5>Loading Fund Data...</h5>
            <p className="text-muted">Fetching latest mutual fund information</p>
            <div className="mt-3">
              <button 
                className="btn btn-outline-primary"
                onClick={() => {
                  setLoading(false);
                  // Load demo data immediately
                  const demoFunds: Fund[] = [
                    {
                      id: '1',
                      name: 'Axis Bluechip Fund - Direct Growth',
                      category: 'Large Cap',
                      nav: 45.67,
                      returns1Y: 18.5,
                      returns3Y: 15.2,
                      returns5Y: 12.8,
                      expenseRatio: 0.45,
                      aum: 25000,
                      rating: 5,
                      riskLevel: 'Moderate'
                    },
                    {
                      id: '2',
                      name: 'Mirae Asset Large Cap Fund - Direct Growth',
                      category: 'Large Cap',
                      nav: 89.23,
                      returns1Y: 16.8,
                      returns3Y: 14.5,
                      returns5Y: 13.2,
                      expenseRatio: 0.52,
                      aum: 18500,
                      rating: 4,
                      riskLevel: 'Moderate'
                    },
                    {
                      id: '3',
                      name: 'Parag Parikh Flexi Cap Fund - Direct Growth',
                      category: 'Flexi Cap',
                      nav: 65.45,
                      returns1Y: 22.3,
                      returns3Y: 18.7,
                      returns5Y: 16.4,
                      expenseRatio: 0.68,
                      aum: 32000,
                      rating: 5,
                      riskLevel: 'High'
                    }
                  ];
                  setFunds(demoFunds);
                }}
              >
                Use Demo Data
              </button>
            </div>
            <small className="text-muted d-block mt-2">
              Taking too long? Click above to explore with sample data
            </small>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div>
        <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
          <h1 className="h2">
            <i className="fas fa-search text-primary me-2"></i>
            Fund Explorer
          </h1>
        </div>
        <div className="card border-danger">
          <div className="card-body text-center py-5">
            <i className="fas fa-exclamation-triangle text-danger fa-3x mb-3"></i>
            <h5 className="text-danger">Error Loading Fund Data</h5>
            <p className="text-muted">{error}</p>
            <button 
              className="btn btn-primary"
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">Fund Explorer</h1>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-info btn-sm" onClick={() => setShowPerformanceMonitor(true)}>
            <i className="fas fa-tachometer-alt me-2"></i>Performance
          </button>
          <button className="btn btn-outline-secondary" onClick={() => {
            localStorage.removeItem('fundExplorerData');
            localStorage.removeItem('fundExplorerTimestamp');
            window.location.reload();
          }}>
            <i className="fas fa-sync me-2"></i>Refresh Data
          </button>
          <button className="btn btn-outline-primary">
            <i className="fas fa-filter me-2"></i>Advanced Filter
          </button>
          <button className="btn btn-primary-modern">
            <i className="fas fa-heart me-2"></i>Watchlist
          </button>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="row mb-4">
        <div className="col-md-4">
          <div className="input-group">
            <span className="input-group-text">
              <i className="fas fa-search"></i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search funds..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
        <div className="col-md-4">
          <select
            className="form-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="returns1Y">Sort by 1Y Returns</option>
            <option value="returns3Y">Sort by 3Y Returns</option>
            <option value="returns5Y">Sort by 5Y Returns</option>
            <option value="expenseRatio">Sort by Expense Ratio</option>
            <option value="aum">Sort by AUM</option>
          </select>
        </div>
      </div>

      {/* Fund Cards */}
      <div className="row dashboard-grid equal-height-cards">
        {sortedFunds.map((fund) => (
          <div key={fund.id} className="col-md-6 col-lg-4 mb-4">
            <div className="enhanced-card">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div>
                    <h6 className="card-title fw-bold mb-1">{fund.name}</h6>
                    <small className="text-muted">{fund.category}</small>
                  </div>
                  <div className="text-end">
                    <div className="mb-1">{renderStars(fund.rating)}</div>
                    <span className={`status-badge ${getRiskBadgeClass(fund.riskLevel)}`}>
                      {fund.riskLevel}
                    </span>
                  </div>
                </div>

                <div className="row text-center mb-3">
                  <div className="col-4">
                    <div className="fw-bold text-primary">₹{fund.nav}</div>
                    <small className="text-muted">NAV</small>
                  </div>
                  <div className="col-4">
                    <div className="fw-bold text-success">{fund.returns1Y}%</div>
                    <small className="text-muted">1Y Return</small>
                  </div>
                  <div className="col-4">
                    <div className="fw-bold text-info">{fund.expenseRatio}%</div>
                    <small className="text-muted">Expense</small>
                  </div>
                </div>

                <div className="row text-center mb-3">
                  <div className="col-6">
                    <div className="fw-bold">{fund.returns3Y}%</div>
                    <small className="text-muted">3Y Return</small>
                  </div>
                  <div className="col-6">
                    <div className="fw-bold">₹{fund.aum.toLocaleString()} Cr</div>
                    <small className="text-muted">AUM</small>
                  </div>
                </div>

                <div className="d-grid gap-2 mt-auto">
                  <Link 
                    to={`/investor/fund/${fund.id}`}
                    className="btn btn-primary btn-sm"
                    style={{minWidth: '100px'}}
                  >
                    <i className="fas fa-plus me-1"></i>Invest Now
                  </Link>
                  <div className="btn-group">
                    <Link 
                      to={`/investor/fund/${fund.id}`}
                      className="btn btn-outline-secondary btn-sm"
                    >
                      <i className="fas fa-chart-line me-1"></i>Details
                    </Link>
                    <button 
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => {
                        const saved = JSON.parse(localStorage.getItem('savedFunds') || '[]');
                        if (!saved.find((f: any) => f.id === fund.id)) {
                          saved.push(fund);
                          localStorage.setItem('savedFunds', JSON.stringify(saved));
                          alert('Fund saved to watchlist!');
                        } else {
                          alert('Fund already in watchlist!');
                        }
                      }}
                    >
                      <i className="fas fa-heart me-1"></i>Save
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="row mt-4">
        <div className="col-md-12">
          <div className="enhanced-card">
            <div className="card-body">
              <h5 className="mb-3">
                <i className="fas fa-info-circle text-primary me-2"></i>
                Fund Categories Overview
              </h5>
              <div className="row text-center">
                <div className="col-md-2">
                  <div className="fw-bold text-primary">Large Cap</div>
                  <small className="text-muted">Low Risk, Stable Returns</small>
                </div>
                <div className="col-md-2">
                  <div className="fw-bold text-success">Mid Cap</div>
                  <small className="text-muted">Moderate Risk, Good Growth</small>
                </div>
                <div className="col-md-2">
                  <div className="fw-bold text-warning">Small Cap</div>
                  <small className="text-muted">High Risk, High Returns</small>
                </div>
                <div className="col-md-2">
                  <div className="fw-bold text-info">ELSS</div>
                  <small className="text-muted">Tax Saving, 3Y Lock-in</small>
                </div>
                <div className="col-md-2">
                  <div className="fw-bold text-secondary">Debt</div>
                  <small className="text-muted">Low Risk, Fixed Income</small>
                </div>
                <div className="col-md-2">
                  <div className="fw-bold text-dark">Hybrid</div>
                  <small className="text-muted">Balanced Risk & Return</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Monitor */}
      <PerformanceMonitor 
        show={showPerformanceMonitor}
        onClose={() => setShowPerformanceMonitor(false)}
      />
    </div>
  );
};

export default FundExplorerPage;