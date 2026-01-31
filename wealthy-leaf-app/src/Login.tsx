import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import logo from './logo.svg';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<'investor' | 'broker' | 'admin'>('investor');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Demo credentials
  const demoCredentials = {
    investor: { email: 'investor@example.com', password: 'investor123' },
    broker: { email: 'broker@example.com', password: 'broker123' },
    admin: { email: 'admin@example.com', password: 'admin123' }
  };

  useEffect(() => {
    if (location.state?.message) {
      setSuccessMessage(location.state.message);
    }
  }, [location.state]);

  const handleDemoLogin = (userType: 'investor' | 'broker' | 'admin') => {
    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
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
      
      setLoading(false);
      
      // Navigate to the appropriate dashboard
      navigate(`/${userType}`);
    }, 1000);
  };

  const handleCredentialLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setLoading(true);

    try {
      // Check against demo credentials
      const credentials = demoCredentials[selectedRole];
      
      if (email === credentials.email && password === credentials.password) {
        // Successful login
        const demoTokens = {
          investor: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjMiLCJyb2xlIjoiaW52ZXN0b3IifQ.demo',
          broker: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjIiLCJyb2xlIjoiYnJva2VyIn0.demo',
          admin: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjEiLCJyb2xlIjoiYWRtaW4ifQ.demo'
        };

        localStorage.setItem('token', demoTokens[selectedRole]);
        window.dispatchEvent(new Event('auth-change'));
        
        // Navigate based on selected role
        navigate(`/${selectedRole}`);
      } else {
        setError('Invalid email or password. Please check your credentials.');
      }
    } catch (err: any) {
      setError('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoCredentials = (role: 'investor' | 'broker' | 'admin') => {
    setSelectedRole(role);
    setEmail(demoCredentials[role].email);
    setPassword(demoCredentials[role].password);
    setError('');
  };

  return (
    <div className="login-page">
      <div className="container">
        <div className="row justify-content-center align-items-center min-vh-100">
          <div className="col-md-6 col-lg-5">
            <div className="login-card enhanced-card">
              <div className="text-center mb-4">
                <img src={logo} alt="WealthyLeaf" className="login-logo mb-3" />
                <h2 className="login-title">Welcome Back</h2>
                <p className="login-subtitle">Sign in to your WealthyLeaf account</p>
              </div>

              {error && (
                <div className="alert alert-danger d-flex align-items-center">
                  <i className="fas fa-exclamation-triangle me-2"></i>
                  {error}
                </div>
              )}
              
              {successMessage && (
                <div className="alert alert-success d-flex align-items-center">
                  <i className="fas fa-check-circle me-2"></i>
                  {successMessage}
                </div>
              )}

              {/* Role Selection */}
              <div className="role-selection mb-4">
                <label className="form-label fw-bold">Select Your Role</label>
                <div className="btn-group w-100" role="group">
                  <input 
                    type="radio" 
                    className="btn-check" 
                    name="role" 
                    id="investor" 
                    checked={selectedRole === 'investor'}
                    onChange={() => setSelectedRole('investor')}
                  />
                  <label className="btn btn-outline-primary" htmlFor="investor">
                    <i className="fas fa-user-circle me-2"></i>Investor
                  </label>

                  <input 
                    type="radio" 
                    className="btn-check" 
                    name="role" 
                    id="broker" 
                    checked={selectedRole === 'broker'}
                    onChange={() => setSelectedRole('broker')}
                  />
                  <label className="btn btn-outline-primary" htmlFor="broker">
                    <i className="fas fa-user-tie me-2"></i>Broker
                  </label>

                  <input 
                    type="radio" 
                    className="btn-check" 
                    name="role" 
                    id="admin" 
                    checked={selectedRole === 'admin'}
                    onChange={() => setSelectedRole('admin')}
                  />
                  <label className="btn btn-outline-primary" htmlFor="admin">
                    <i className="fas fa-shield-alt me-2"></i>Admin
                  </label>
                </div>
              </div>

              {/* Login Form */}
              <form onSubmit={handleCredentialLogin}>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-bold">
                    <i className="fas fa-envelope me-2"></i>Email Address
                  </label>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="password" className="form-label fw-bold">
                    <i className="fas fa-lock me-2"></i>Password
                  </label>
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                  />
                </div>

                <div className="d-grid mb-3">
                  <button 
                    type="submit" 
                    className="btn btn-primary-modern btn-lg" 
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                        Signing In...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-sign-in-alt me-2"></i>
                        Sign In as {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Demo Credentials Helper */}
              <div className="demo-helper">
                <hr className="my-4" />
                <h6 className="text-center mb-3">Demo Credentials</h6>
                <div className="row g-2">
                  <div className="col-4">
                    <button 
                      onClick={() => fillDemoCredentials('investor')}
                      className="btn btn-outline-success btn-sm w-100"
                      disabled={loading}
                    >
                      <i className="fas fa-user-circle me-1"></i>
                      <small>Investor</small>
                    </button>
                  </div>
                  <div className="col-4">
                    <button 
                      onClick={() => fillDemoCredentials('broker')}
                      className="btn btn-outline-info btn-sm w-100"
                      disabled={loading}
                    >
                      <i className="fas fa-user-tie me-1"></i>
                      <small>Broker</small>
                    </button>
                  </div>
                  <div className="col-4">
                    <button 
                      onClick={() => fillDemoCredentials('admin')}
                      className="btn btn-outline-warning btn-sm w-100"
                      disabled={loading}
                    >
                      <i className="fas fa-shield-alt me-1"></i>
                      <small>Admin</small>
                    </button>
                  </div>
                </div>
                <small className="text-muted d-block text-center mt-2">
                  Click above to auto-fill demo credentials
                </small>
              </div>

              {/* Quick Demo Login */}
              <div className="quick-demo-login mt-4">
                <hr />
                <h6 className="text-center mb-3">Or Quick Demo Access</h6>
                <div className="row g-2">
                  <div className="col-4">
                    <button 
                      onClick={() => handleDemoLogin('investor')}
                      className="btn btn-success btn-sm w-100"
                      disabled={loading}
                    >
                      <i className="fas fa-rocket me-1"></i>
                      <small>Investor Demo</small>
                    </button>
                  </div>
                  <div className="col-4">
                    <button 
                      onClick={() => handleDemoLogin('broker')}
                      className="btn btn-info btn-sm w-100"
                      disabled={loading}
                    >
                      <i className="fas fa-rocket me-1"></i>
                      <small>Broker Demo</small>
                    </button>
                  </div>
                  <div className="col-4">
                    <button 
                      onClick={() => handleDemoLogin('admin')}
                      className="btn btn-warning btn-sm w-100"
                      disabled={loading}
                    >
                      <i className="fas fa-rocket me-1"></i>
                      <small>Admin Demo</small>
                    </button>
                  </div>
                </div>
              </div>

              {/* Footer Links */}
              <div className="text-center mt-4">
                <p className="mb-2">
                  Don't have an account? <Link to="/register" className="text-primary fw-bold">Sign Up</Link>
                </p>
                <Link to="/" className="text-muted">
                  <i className="fas fa-arrow-left me-2"></i>Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;