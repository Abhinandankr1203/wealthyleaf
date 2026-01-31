import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from './logo.svg';

const Home = () => {
  const [selectedUserType, setSelectedUserType] = useState<'investor' | 'broker' | 'admin' | null>(null);
  const navigate = useNavigate();

  const handleDirectLogin = (userType: 'investor' | 'broker' | 'admin') => {
    // Create a demo token for the selected user type
    const demoTokens = {
      investor: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjMiLCJyb2xlIjoiaW52ZXN0b3IifQ.demo',
      broker: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjIiLCJyb2xlIjoiYnJva2VyIn0.demo',
      admin: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEiLCJyb2xlIjoiYWRtaW4ifQ.demo'
    };

    // Store the demo token
    localStorage.setItem('token', demoTokens[userType]);
    
    // Dispatch auth change event
    window.dispatchEvent(new Event('auth-change'));
    
    // Navigate to the appropriate dashboard
    navigate(`/${userType}`);
  };

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section text-white">
        <div className="hero-overlay"></div>
        <div className="container text-center position-relative">
          <div className="hero-logo mb-4">
            <img src={logo} alt="WealthyLeaf" className="logo-large" />
          </div>
          <h1 className="hero-title">India's Most Advanced Mutual Fund Platform</h1>
          <p className="hero-subtitle">
            Experience the future of mutual fund investing with AI-powered insights, 
            zero-commission trading, and professional-grade portfolio management tools.
          </p>
          
          {/* User Type Selection */}
          <div className="user-type-selection mt-5">
            <h3 className="mb-4 text-light">Choose Your Role</h3>
            <div className="row justify-content-center">
              <div className="col-md-4 mb-3">
                <div 
                  className={`user-type-card ${selectedUserType === 'investor' ? 'active' : ''}`}
                  onClick={() => setSelectedUserType('investor')}
                >
                  <div className="user-type-icon">
                    <i className="fas fa-user-circle"></i>
                  </div>
                  <h5>Investor</h5>
                  <p>Start your investment journey with smart SIPs and AI-powered fund selection</p>
                  <div className="user-type-features">
                    <small>✓ Zero Commission Investing</small><br/>
                    <small>✓ Goal-Based SIP Planning</small><br/>
                    <small>✓ AI Fund Recommendations</small>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div 
                  className={`user-type-card ${selectedUserType === 'broker' ? 'active' : ''}`}
                  onClick={() => setSelectedUserType('broker')}
                >
                  <div className="user-type-icon">
                    <i className="fas fa-user-tie"></i>
                  </div>
                  <h5>Mutual Fund Distributor</h5>
                  <p>Grow your business with advanced client management and analytics tools</p>
                  <div className="user-type-features">
                    <small>✓ Client Portfolio Management</small><br/>
                    <small>✓ Commission Tracking</small><br/>
                    <small>✓ Business Analytics</small>
                  </div>
                </div>
              </div>
              <div className="col-md-4 mb-3">
                <div 
                  className={`user-type-card ${selectedUserType === 'admin' ? 'active' : ''}`}
                  onClick={() => setSelectedUserType('admin')}
                >
                  <div className="user-type-icon">
                    <i className="fas fa-shield-alt"></i>
                  </div>
                  <h5>Administrator</h5>
                  <p>Manage platform operations with comprehensive admin tools and analytics</p>
                  <div className="user-type-features">
                    <small>✓ Platform Management</small><br/>
                    <small>✓ User Administration</small><br/>
                    <small>✓ System Analytics</small>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="hero-actions mt-4">
              {selectedUserType ? (
                <div className="selected-user-actions">
                  <button 
                    onClick={() => handleDirectLogin(selectedUserType)}
                    className="btn btn-lg btn-primary-modern me-3"
                  >
                    <i className="fas fa-sign-in-alt me-2"></i>
                    Login as {selectedUserType.charAt(0).toUpperCase() + selectedUserType.slice(1)}
                  </button>
                  {selectedUserType === 'investor' && (
                    <Link to="/register" className="btn btn-lg btn-outline-light">
                      <i className="fas fa-user-plus me-2"></i>
                      Create Account
                    </Link>
                  )}
                </div>
              ) : (
                <div className="default-actions">
                  <Link to="/register" className="btn btn-lg btn-primary-modern me-3">
                    <i className="fas fa-rocket me-2"></i>
                    Start Investing Today
                  </Link>
                  <Link to="/login" className="btn btn-lg btn-outline-light">
                    <i className="fas fa-sign-in-alt me-2"></i>
                    Sign In
                  </Link>
                </div>
              )}
            </div>

            {/* Quick Login Section */}
            <div className="quick-login-section mt-5">
              <h4 className="mb-4 text-light">Quick Demo Login</h4>
              <div className="row justify-content-center">
                <div className="col-md-4">
                  <button 
                    onClick={() => handleDirectLogin('investor')}
                    className="btn btn-outline-light w-100 mb-2"
                  >
                    <i className="fas fa-user-circle me-2"></i>
                    Demo Investor Login
                  </button>
                </div>
                <div className="col-md-4">
                  <button 
                    onClick={() => handleDirectLogin('broker')}
                    className="btn btn-outline-light w-100 mb-2"
                  >
                    <i className="fas fa-user-tie me-2"></i>
                    Demo Broker Login
                  </button>
                </div>
                <div className="col-md-4">
                  <button 
                    onClick={() => handleDirectLogin('admin')}
                    className="btn btn-outline-light w-100 mb-2"
                  >
                    <i className="fas fa-shield-alt me-2"></i>
                    Demo Admin Login
                  </button>
                </div>
              </div>
              <small className="text-light opacity-75 mt-3 d-block">
                Click any button above for instant demo access - no registration required!
              </small>
              
              {/* Demo Credentials */}
              <div className="demo-credentials mt-4 p-3" style={{background: 'rgba(255,255,255,0.1)', borderRadius: '10px'}}>
                <h6 className="text-light mb-3">Demo Login Credentials (Optional)</h6>
                <div className="row text-start">
                  <div className="col-md-4">
                    <strong className="text-success">Investor:</strong><br/>
                    <small>investor@example.com</small><br/>
                    <small>investor123</small>
                  </div>
                  <div className="col-md-4">
                    <strong className="text-info">Broker:</strong><br/>
                    <small>broker@example.com</small><br/>
                    <small>broker123</small>
                  </div>
                  <div className="col-md-4">
                    <strong className="text-warning">Admin:</strong><br/>
                    <small>admin@example.com</small><br/>
                    <small>admin123</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="hero-trust-indicators mt-5">
            <div className="row text-center">
              <div className="col-md-3">
                <div className="trust-item">
                  <i className="fas fa-shield-alt fa-2x mb-2"></i>
                  <div>SEBI Registered</div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="trust-item">
                  <i className="fas fa-lock fa-2x mb-2"></i>
                  <div>Bank-Grade Security</div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="trust-item">
                  <i className="fas fa-award fa-2x mb-2"></i>
                  <div>Award Winning Platform</div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="trust-item">
                  <i className="fas fa-headset fa-2x mb-2"></i>
                  <div>24/7 Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="row">
            <div className="col-md-3 stat-item">
              <div className="stat-number">2M+</div>
              <div className="stat-label">Active Investors</div>
            </div>
            <div className="col-md-3 stat-item">
              <div className="stat-number">₹50K Cr+</div>
              <div className="stat-label">Assets Under Management</div>
            </div>
            <div className="col-md-3 stat-item">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Platform Uptime</div>
            </div>
            <div className="col-md-3 stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Expert Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Mutual Fund Features Section */}
      <section className="bg-white py-5">
        <div className="container">
          <h2 className="section-title">Why Choose WealthyLeaf for Mutual Funds?</h2>
          <div className="row justify-content-center">
            <div className="col-md-4 mb-4">
              <div className="card enhanced-card h-100 text-center p-4">
                <div className="card-body">
                  <div className="feature-icon">
                    <i className="fas fa-chart-line"></i>
                  </div>
                  <h5 className="card-title fw-bold">Smart Fund Selection</h5>
                  <p className="card-text text-dark">
                    AI-powered fund recommendations based on your goals, risk profile, and market analysis.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card enhanced-card h-100 text-center p-4">
                <div className="card-body">
                  <div className="feature-icon">
                    <i className="fas fa-target"></i>
                  </div>
                  <h5 className="card-title fw-bold">Goal-Based SIPs</h5>
                  <p className="card-text text-dark">
                    Plan for retirement, education, or dream vacation with customized SIP strategies.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card enhanced-card h-100 text-center p-4">
                <div className="card-body">
                  <div className="feature-icon">
                    <i className="fas fa-graduation-cap"></i>
                  </div>
                  <h5 className="card-title fw-bold">MF Education Hub</h5>
                  <p className="card-text text-dark">
                    Learn about mutual funds with interactive guides, calculators, and expert insights.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Advanced Features Section */}
      <section className="py-5">
        <div className="container">
          <h2 className="section-title">Advanced Mutual Fund Features</h2>
          <div className="row align-items-center">
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1911&auto=format&fit=crop"
                alt="Advanced Features"
                className="img-fluid rounded shadow"
              />
            </div>
            <div className="col-lg-6 mt-4 mt-lg-0">
              <div className="d-flex align-items-start mb-4">
                <i className="fas fa-robot fa-2x text-success me-3"></i>
                <div>
                  <h5 className="fw-bold">AI Fund Analysis</h5>
                  <p>
                    Advanced algorithms analyze 1000+ mutual funds to recommend the best options for your portfolio.
                  </p>
                </div>
              </div>
              <div className="d-flex align-items-start mb-4">
                <i className="fas fa-calculator fa-2x text-primary me-3"></i>
                <div>
                  <h5 className="fw-bold">SIP Calculators</h5>
                  <p>
                    Plan your investments with advanced SIP calculators including inflation adjustment and goal planning.
                  </p>
                </div>
              </div>
              <div className="d-flex align-items-start mb-4">
                <i className="fas fa-chart-pie fa-2x text-info me-3"></i>
                <div>
                  <h5 className="fw-bold">Portfolio Rebalancing</h5>
                  <p>
                    Automatic portfolio rebalancing to maintain optimal asset allocation across fund categories.
                  </p>
                </div>
              </div>
              <div className="d-flex align-items-start">
                <i className="fas fa-file-invoice-dollar fa-2x text-warning me-3"></i>
                <div>
                  <h5 className="fw-bold">Tax Optimization</h5>
                  <p>
                    Smart tax-loss harvesting and ELSS recommendations to maximize your tax savings.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white py-5">
        <div className="container">
          <h2 className="section-title">What Our Investors Say</h2>
          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="card enhanced-card h-100">
                <div className="card-body">
                  <div className="mb-3">
                    <i className="fas fa-star text-warning"></i>
                    <i className="fas fa-star text-warning"></i>
                    <i className="fas fa-star text-warning"></i>
                    <i className="fas fa-star text-warning"></i>
                    <i className="fas fa-star text-warning"></i>
                  </div>
                  <p className="card-text text-dark">
                    "WealthyLeaf's AI recommendations helped me choose the perfect mutual funds for my retirement planning. My SIPs are performing excellently!"
                  </p>
                  <footer className="blockquote-footer mt-3 text-muted">Priya Sharma, Software Engineer</footer>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card enhanced-card h-100">
                <div className="card-body">
                  <div className="mb-3">
                    <i className="fas fa-star text-warning"></i>
                    <i className="fas fa-star text-warning"></i>
                    <i className="fas fa-star text-warning"></i>
                    <i className="fas fa-star text-warning"></i>
                    <i className="fas fa-star text-warning"></i>
                  </div>
                  <p className="card-text text-dark">
                    "The goal-based SIP feature is amazing. I'm systematically building wealth for my daughter's education with the right fund allocation."
                  </p>
                  <footer className="blockquote-footer mt-3 text-muted">Rajesh Kumar, Business Owner</footer>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="card enhanced-card h-100">
                <div className="card-body">
                  <div className="mb-3">
                    <i className="fas fa-star text-warning"></i>
                    <i className="fas fa-star text-warning"></i>
                    <i className="fas fa-star text-warning"></i>
                    <i className="fas fa-star text-warning"></i>
                    <i className="fas fa-star text-warning"></i>
                  </div>
                  <p className="card-text text-dark">
                    "Zero commission mutual fund investing with professional-grade analytics. WealthyLeaf has everything I need for my investment journey."
                  </p>
                  <footer className="blockquote-footer mt-3 text-muted">Anita Desai, Doctor</footer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
};

export default Home;