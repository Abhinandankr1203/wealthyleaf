import React from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import PortfolioChart from './PortfolioChart';
import PortfolioTable from './PortfolioTable';
import InvestPage from './InvestPage';
import FundDetailsPage from './FundDetailsPage';
import AiAdvisorPage from './AiAdvisorPage';
import GoalsPage from './GoalsPage';
import { portfolioHoldings, assetAllocation, getPortfolioHoldings, getAssetAllocation } from './services/investmentData';
import AdvancedChartPage from './AdvancedChartPage';
import SipManagementPage from './SipManagementPage';
import FundExplorerPage from './FundExplorerPage';
import SipCalculatorPage from './SipCalculatorPage';
import EnhancedPortfolioDashboard from './EnhancedPortfolioDashboard';
import RiskProfilingPage from './RiskProfilingPage';
import GoalBasedInvestingPage from './GoalBasedInvestingPage';
import InvestmentToolsHub from './InvestmentToolsHub';
import TransactionManagementPage from './TransactionManagementPage';
import FundComparisonPage from './FundComparisonPage';
import TaxPlanningPage from './TaxPlanningPage';
import PersonalFinanceDashboard from './PersonalFinanceDashboard';

const DashboardHome = () => {
  const [realPortfolioHoldings, setRealPortfolioHoldings] = React.useState(portfolioHoldings);
  const [realAssetAllocation, setRealAssetAllocation] = React.useState(assetAllocation);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const loadRealData = async () => {
      try {
        setLoading(true);
        
        // Fetch real portfolio data
        const realHoldings = await getPortfolioHoldings();
        const realAllocation = await getAssetAllocation();
        
        setRealPortfolioHoldings(realHoldings);
        setRealAssetAllocation(realAllocation);
        
        console.log('✅ Real data loaded in InvestorDashboard');
      } catch (error) {
        console.error('Error loading real data:', error);
        // Keep using demo data as fallback
      } finally {
        setLoading(false);
      }
    };

    loadRealData();
  }, []);

  const totalInvestment = realPortfolioHoldings.reduce((acc, holding) => acc + (holding.avgBuyPrice || 0) * (holding.quantity || 0), 0);
  const currentValue = realPortfolioHoldings.reduce((acc, holding) => acc + (holding.currentPrice || 0) * (holding.quantity || 0), 0);
  const overallGain = currentValue - totalInvestment;
  const overallGainPercentage = totalInvestment > 0 ? (overallGain / totalInvestment) * 100 : 0;
  const totalSIPAmount = realPortfolioHoldings.reduce((acc, holding) => acc + (holding.sipAmount || 0), 0);
  const activeSIPs = realPortfolioHoldings.filter(holding => (holding.sipAmount || 0) > 0).length;

  return (
    <>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">
          <i className="fas fa-tachometer-alt text-primary me-2"></i>
          Mutual Fund Dashboard
        </h1>
        <div className="btn-group">
          <Link to="/investor/invest" className="btn btn-primary-modern">
            <i className="fas fa-plus me-2"></i>Invest Now
          </Link>
          <Link to="/investor/sip" className="btn btn-outline-primary">
            <i className="fas fa-calendar-alt me-2"></i>Start SIP
          </Link>
        </div>
      </div>

      {/* Portfolio Overview */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">₹{totalInvestment.toLocaleString()}</div>
            <div className="metric-label">Total Investment</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">₹{currentValue.toLocaleString()}</div>
            <div className="metric-label">Current Value</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value text-success">₹{overallGain.toLocaleString()}</div>
            <div className="metric-label">Total Returns ({overallGainPercentage.toFixed(2)}%)</div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="metric-card">
            <div className="metric-value">₹{totalSIPAmount.toLocaleString()}</div>
            <div className="metric-label">Monthly SIP ({activeSIPs} Active)</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row mb-4">
        <div className="col-md-3">
          <Link to="/investor/enhanced-portfolio" className="text-decoration-none">
            <div className="enhanced-card p-3 text-center">
              <i className="fas fa-chart-line fa-2x text-primary mb-2"></i>
              <h6>Enhanced Portfolio</h6>
              <button className="btn btn-outline-primary btn-sm">View Details</button>
            </div>
          </Link>
        </div>
        <div className="col-md-3">
          <Link to="/investor/goal-investing" className="text-decoration-none">
            <div className="enhanced-card p-3 text-center">
              <i className="fas fa-bullseye fa-2x text-success mb-2"></i>
              <h6>Goal-Based Investing</h6>
              <button className="btn btn-outline-success btn-sm">Plan Goals</button>
            </div>
          </Link>
        </div>
        <div className="col-md-3">
          <Link to="/investor/risk-profiling" className="text-decoration-none">
            <div className="enhanced-card p-3 text-center">
              <i className="fas fa-user-shield fa-2x text-info mb-2"></i>
              <h6>Risk Assessment</h6>
              <button className="btn btn-outline-info btn-sm">Take Quiz</button>
            </div>
          </Link>
        </div>
        <div className="col-md-3">
          <Link to="/investor/investment-tools" className="text-decoration-none">
            <div className="enhanced-card p-3 text-center">
              <i className="fas fa-tools fa-2x text-warning mb-2"></i>
              <h6>Investment Tools</h6>
              <button className="btn btn-outline-warning btn-sm">Calculators</button>
            </div>
          </Link>
        </div>
      </div>

      {/* New Features Highlight */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card bg-gradient-primary text-white">
            <div className="card-body">
              <div className="row align-items-center">
                <div className="col-md-8">
                  <h5 className="mb-2">🚀 New Features Available!</h5>
                  <p className="mb-0">Experience our enhanced portfolio dashboard, goal-based investing, and comprehensive investment tools.</p>
                </div>
                <div className="col-md-4 text-end">
                  <Link to="/investor/enhanced-portfolio" className="btn btn-light">
                    Explore Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fund Category Allocation */}
      <div className="row">
        <div className="col-md-8">
          <div className="chart-container">
            <h5 className="chart-title">
              <i className="fas fa-chart-pie text-primary me-2"></i>
              Fund Category Allocation
            </h5>
            <PortfolioChart data={assetAllocation} />
          </div>
        </div>
        <div className="col-md-4">
          <div className="enhanced-card p-4">
            <h5 className="mb-3">
              <i className="fas fa-star text-warning me-2"></i>
              Top Performing Funds
            </h5>
            {portfolioHoldings.slice(0, 3).map((fund) => (
              <div key={fund.id} className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <div className="fw-bold" style={{fontSize: '0.9rem'}}>{fund.name.split(' - ')[0]}</div>
                  <small className="text-muted">{fund.category}</small>
                </div>
                <div className="text-end">
                  <div className="fw-bold text-success">{fund.returns1Y}%</div>
                  <small className="text-muted">1Y Return</small>
                </div>
              </div>
            ))}
            <Link to="/investor/fund-explorer" className="btn btn-outline-primary btn-sm w-100 mt-2">View All Funds</Link>
          </div>
        </div>
      </div>
    </>
  );
};

const Portfolio = () => (
  <>
    <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
      <h1 className="h2">
        <i className="fas fa-briefcase text-primary me-2"></i>
        My Mutual Funds
      </h1>
      <div className="btn-group">
        <button 
          className="btn btn-outline-primary"
          onClick={() => {
            // Export portfolio data as CSV
            const csvData = portfolioHoldings.map(h => 
              `${h.name},${h.quantity},${h.avgBuyPrice},${h.currentPrice},${h.totalValue}`
            ).join('\n');
            const blob = new Blob([`Name,Quantity,Avg Price,Current Price,Total Value\n${csvData}`], 
              { type: 'text/csv' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'portfolio.csv';
            a.click();
          }}
        >
          <i className="fas fa-download me-2"></i>Export
        </button>
        <button 
          className="btn btn-outline-secondary"
          onClick={() => window.location.reload()}
        >
          <i className="fas fa-sync me-2"></i>Refresh
        </button>
      </div>
    </div>
    <PortfolioTable holdings={portfolioHoldings} />
  </>
);



const InvestorDashboard = () => {
  return (
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar */}
        <nav
          id="sidebar"
          className="col-md-3 col-lg-2 d-md-block sidebar-modern sidebar collapse"
        >
          <div className="position-sticky pt-3">
            <ul className="nav flex-column">
              <li className="nav-item">
                <Link className="nav-link" to="/investor/dashboard">
                  <i className="fas fa-tachometer-alt"></i> Dashboard
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/investor/enhanced-portfolio">
                  <i className="fas fa-chart-line"></i> Enhanced Portfolio
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/investor/portfolio">
                  <i className="fas fa-briefcase"></i> My Funds
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/investor/goal-investing">
                  <i className="fas fa-bullseye"></i> Goal-Based Investing
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/investor/risk-profiling">
                  <i className="fas fa-user-shield"></i> Risk Profiling
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/investor/transactions">
                  <i className="fas fa-exchange-alt"></i> Transactions
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/investor/personal-finance">
                  <i className="fas fa-wallet"></i> Personal Finance
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/investor/investment-tools">
                  <i className="fas fa-tools"></i> Investment Tools
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/investor/invest">
                  <i className="fas fa-plus-circle"></i> Invest in Funds
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/investor/sip">
                  <i className="fas fa-calendar-alt"></i> Manage SIPs
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/investor/fund-explorer">
                  <i className="fas fa-search"></i> Fund Explorer
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/investor/fund-comparison">
                  <i className="fas fa-balance-scale"></i> Fund Comparison
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/investor/ai-advisor">
                  <i className="fas fa-robot"></i> AI Fund Advisor
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/investor/goals">
                  <i className="fas fa-target"></i> Financial Goals
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/investor/tax-planning">
                  <i className="fas fa-file-invoice-dollar"></i> Tax Planning
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/investor/fund-analysis">
                  <i className="fas fa-chart-bar"></i> Fund Analysis
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        {/* Main content */}
        <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4">
          <Routes>
            <Route path="dashboard" element={<DashboardHome />} />
            <Route path="enhanced-portfolio" element={<EnhancedPortfolioDashboard />} />
            <Route path="portfolio" element={<Portfolio />} />
            <Route path="goal-investing" element={<GoalBasedInvestingPage />} />
            <Route path="risk-profiling" element={<RiskProfilingPage />} />
            <Route path="transactions" element={<TransactionManagementPage />} />
            <Route path="personal-finance" element={<PersonalFinanceDashboard />} />
            <Route path="investment-tools" element={<InvestmentToolsHub />} />
            <Route path="invest" element={<InvestPage />} />
            <Route path="fund/:id" element={<FundDetailsPage />} />
            <Route path="sip" element={<SipManagementPage />} />
            <Route path="fund-explorer" element={<FundExplorerPage />} />
            <Route path="fund-comparison" element={<FundComparisonPage />} />
            <Route path="ai-advisor" element={<AiAdvisorPage />} />
            <Route path="goals" element={<GoalsPage />} />
            <Route path="tax-planning" element={<TaxPlanningPage />} />
            <Route path="fund-analysis" element={<AdvancedChartPage />} />
            <Route path="calculators" element={<SipCalculatorPage />} />
            <Route index element={<DashboardHome />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default InvestorDashboard;