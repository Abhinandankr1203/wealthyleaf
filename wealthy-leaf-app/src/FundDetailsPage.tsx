import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { amfiDataService } from './services/amfiDataService';

interface FundDetails {
  id: string;
  schemeName: string;
  amc: string;
  category: string;
  nav: number;
  returns1Y: number;
  returns3Y: number;
  returns5Y: number;
  expenseRatio: number;
  aum: number;
  riskRating: string;
  rating: number;
  minInvestment: number;
}

const FundDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [fund, setFund] = useState<FundDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [investmentAmount, setInvestmentAmount] = useState(5000);
  const [sipAmount, setSipAmount] = useState(1000);

  useEffect(() => {
    const loadFundDetails = async () => {
      try {
        setLoading(true);
        
        // Try to get fund details from AMFI service
        const allFunds = await amfiDataService.getAllFunds();
        const foundFund = allFunds.find((f: any) => f.id === id || f.schemeCode === id);
        
        if (foundFund) {
          setFund({
            id: foundFund.id,
            schemeName: foundFund.schemeName,
            amc: foundFund.amc,
            category: foundFund.category,
            nav: foundFund.nav,
            returns1Y: foundFund.returns1Y,
            returns3Y: foundFund.returns3Y,
            returns5Y: foundFund.returns5Y,
            expenseRatio: foundFund.expenseRatio,
            aum: foundFund.aum,
            riskRating: foundFund.riskRating,
            rating: foundFund.rating,
            minInvestment: foundFund.minInvestment
          });
        } else {
          // Create a demo fund if not found
          setFund({
            id: id || '1',
            schemeName: 'HDFC Top 100 Fund - Direct Plan - Growth',
            amc: 'HDFC Mutual Fund',
            category: 'Large Cap',
            nav: 756.23,
            returns1Y: 18.5,
            returns3Y: 15.2,
            returns5Y: 12.8,
            expenseRatio: 1.25,
            aum: 15000,
            riskRating: 'Moderate',
            rating: 4.2,
            minInvestment: 1000
          });
        }
      } catch (error) {
        console.error('Error loading fund details:', error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadFundDetails();
    }
  }, [id]);

  const handleInvest = () => {
    alert(`Investment of ₹${investmentAmount.toLocaleString()} in ${fund?.schemeName} has been initiated!`);
  };

  const handleStartSIP = () => {
    alert(`SIP of ₹${sipAmount.toLocaleString()} per month in ${fund?.schemeName} has been started!`);
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="text-center py-5">
          <div className="spinner-border text-primary mb-3"></div>
          <p>Loading fund details...</p>
        </div>
      </div>
    );
  }

  if (!fund) {
    return (
      <div className="container mt-4">
        <div className="alert alert-warning">
          <h5>Fund Not Found</h5>
          <p>The requested fund could not be found.</p>
          <Link to="/investor/fund-explorer" className="btn btn-primary">
            Back to Fund Explorer
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      {/* Header */}
      <div className="row mb-4">
        <div className="col-12">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link to="/investor/dashboard">Dashboard</Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="/investor/fund-explorer">Fund Explorer</Link>
              </li>
              <li className="breadcrumb-item active">{fund.schemeName}</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Fund Overview */}
      <div className="row mb-4">
        <div className="col-md-8">
          <div className="card">
            <div className="card-body">
              <h2 className="card-title">{fund.schemeName}</h2>
              <p className="text-muted mb-3">{fund.amc}</p>
              
              <div className="row">
                <div className="col-md-3">
                  <div className="text-center p-3 border rounded">
                    <h4 className="text-primary">₹{fund.nav}</h4>
                    <small className="text-muted">Current NAV</small>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="text-center p-3 border rounded">
                    <h4 className="text-success">{fund.returns1Y}%</h4>
                    <small className="text-muted">1Y Returns</small>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="text-center p-3 border rounded">
                    <h4 className="text-info">{fund.returns3Y}%</h4>
                    <small className="text-muted">3Y Returns</small>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="text-center p-3 border rounded">
                    <h4 className="text-warning">{fund.expenseRatio}%</h4>
                    <small className="text-muted">Expense Ratio</small>
                  </div>
                </div>
              </div>

              <div className="row mt-4">
                <div className="col-md-6">
                  <p><strong>Category:</strong> {fund.category}</p>
                  <p><strong>Risk Level:</strong> 
                    <span className={`badge ms-2 ${
                      fund.riskRating === 'Low' ? 'bg-success' :
                      fund.riskRating === 'High' ? 'bg-danger' : 'bg-warning'
                    }`}>
                      {fund.riskRating}
                    </span>
                  </p>
                  <p><strong>Rating:</strong> 
                    {Array.from({ length: 5 }, (_, i) => (
                      <i key={i} className={`fas fa-star ms-1 ${i < fund.rating ? 'text-warning' : 'text-muted'}`}></i>
                    ))}
                  </p>
                </div>
                <div className="col-md-6">
                  <p><strong>AUM:</strong> ₹{fund.aum.toLocaleString()} Cr</p>
                  <p><strong>5Y Returns:</strong> {fund.returns5Y}%</p>
                  <p><strong>Min Investment:</strong> ₹{fund.minInvestment.toLocaleString()}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Investment Panel */}
        <div className="col-md-4">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Invest Now</h5>
            </div>
            <div className="card-body">
              {/* Lumpsum Investment */}
              <div className="mb-4">
                <h6>Lumpsum Investment</h6>
                <div className="input-group mb-3">
                  <span className="input-group-text">₹</span>
                  <input
                    type="number"
                    className="form-control"
                    value={investmentAmount}
                    onChange={(e) => setInvestmentAmount(Number(e.target.value))}
                    min={fund.minInvestment}
                  />
                </div>
                <button 
                  className="btn btn-primary w-100"
                  onClick={handleInvest}
                >
                  <i className="fas fa-plus me-2"></i>
                  Invest ₹{investmentAmount.toLocaleString()}
                </button>
              </div>

              <hr />

              {/* SIP Investment */}
              <div>
                <h6>Start SIP</h6>
                <div className="input-group mb-3">
                  <span className="input-group-text">₹</span>
                  <input
                    type="number"
                    className="form-control"
                    value={sipAmount}
                    onChange={(e) => setSipAmount(Number(e.target.value))}
                    min={500}
                  />
                  <span className="input-group-text">/month</span>
                </div>
                <button 
                  className="btn btn-success w-100"
                  onClick={handleStartSIP}
                >
                  <i className="fas fa-calendar-alt me-2"></i>
                  Start SIP ₹{sipAmount.toLocaleString()}/month
                </button>
              </div>

              <div className="mt-3">
                <small className="text-muted">
                  <i className="fas fa-info-circle me-1"></i>
                  Minimum SIP amount is ₹500 per month
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-body">
              <h5>Fund Information</h5>
              <div className="row">
                <div className="col-md-6">
                  <h6>Investment Objective</h6>
                  <p className="text-muted">
                    This fund aims to provide long-term capital appreciation by investing 
                    primarily in {fund.category.toLowerCase()} stocks with strong fundamentals 
                    and growth potential.
                  </p>
                </div>
                <div className="col-md-6">
                  <h6>Key Features</h6>
                  <ul className="text-muted">
                    <li>Professional fund management</li>
                    <li>Diversified portfolio</li>
                    <li>Tax efficient (ELSS funds)</li>
                    <li>SIP facility available</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FundDetailsPage;