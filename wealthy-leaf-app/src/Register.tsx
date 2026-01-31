import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from './logo.svg';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<'investor' | 'broker' | 'admin'>('investor');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validatePassword = (password: string) => {
    if (password.length < 8) {
      return 'Password must be at least 8 characters long.';
    }
    if (!/\d/.test(password)) {
      return 'Password must contain at least one number.';
    }
    if (!/[a-z]/.test(password)) {
      return 'Password must contain at least one lowercase letter.';
    }
    if (!/[A-Z]/.test(password)) {
      return 'Password must contain at least one uppercase letter.';
    }
    return '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords don't match!");
      return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    setLoading(true);

    try {
      // Simulate registration success
      setTimeout(() => {
        setLoading(false);
        navigate('/login', { 
          state: { 
            message: `Registration successful! You can now log in as ${selectedRole}.` 
          } 
        });
      }, 1500);
    } catch (err: any) {
      setError('Registration failed. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="container">
        <div className="row justify-content-center align-items-center min-vh-100">
          <div className="col-md-6 col-lg-5">
            <div className="login-card enhanced-card">
              <div className="text-center mb-4">
                <img src={logo} alt="WealthyLeaf" className="login-logo mb-3" />
                <h2 className="login-title">Join WealthyLeaf</h2>
                <p className="login-subtitle">Create your account to start investing</p>
              </div>

              {error && (
                <div className="alert alert-danger d-flex align-items-center">
                  <i className="fas fa-exclamation-triangle me-2"></i>
                  {error}
                </div>
              )}

              {/* Role Selection */}
              <div className="role-selection mb-4">
                <label className="form-label fw-bold">Account Type</label>
                <div className="btn-group w-100" role="group">
                  <input 
                    type="radio" 
                    className="btn-check" 
                    name="role" 
                    id="reg-investor" 
                    checked={selectedRole === 'investor'}
                    onChange={() => setSelectedRole('investor')}
                  />
                  <label className="btn btn-outline-primary" htmlFor="reg-investor">
                    <i className="fas fa-user-circle me-2"></i>Investor
                  </label>

                  <input 
                    type="radio" 
                    className="btn-check" 
                    name="role" 
                    id="reg-broker" 
                    checked={selectedRole === 'broker'}
                    onChange={() => setSelectedRole('broker')}
                  />
                  <label className="btn btn-outline-primary" htmlFor="reg-broker">
                    <i className="fas fa-user-tie me-2"></i>Broker
                  </label>

                  <input 
                    type="radio" 
                    className="btn-check" 
                    name="role" 
                    id="reg-admin" 
                    checked={selectedRole === 'admin'}
                    onChange={() => setSelectedRole('admin')}
                  />
                  <label className="btn btn-outline-primary" htmlFor="reg-admin">
                    <i className="fas fa-shield-alt me-2"></i>Admin
                  </label>
                </div>
              </div>

              {/* Registration Form */}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label fw-bold">
                    <i className="fas fa-user me-2"></i>Full Name
                  </label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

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
                    placeholder="Create a strong password"
                    required
                  />
                  <small className="text-muted">
                    Must be 8+ characters with uppercase, lowercase, and number
                  </small>
                </div>

                <div className="mb-4">
                  <label htmlFor="confirmPassword" className="form-label fw-bold">
                    <i className="fas fa-lock me-2"></i>Confirm Password
                  </label>
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    id="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm your password"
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
                        Creating Account...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-user-plus me-2"></i>
                        Create {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)} Account
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Role Information */}
              <div className="role-info mt-4 p-3" style={{background: '#f8f9fa', borderRadius: '10px'}}>
                <h6 className="mb-2">
                  <i className="fas fa-info-circle text-primary me-2"></i>
                  {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)} Account Benefits
                </h6>
                {selectedRole === 'investor' && (
                  <ul className="small mb-0">
                    <li>Zero commission mutual fund investing</li>
                    <li>AI-powered fund recommendations</li>
                    <li>Goal-based SIP planning</li>
                    <li>Tax optimization tools</li>
                  </ul>
                )}
                {selectedRole === 'broker' && (
                  <ul className="small mb-0">
                    <li>Advanced client management tools</li>
                    <li>Commission tracking and analytics</li>
                    <li>Model portfolio creation</li>
                    <li>Lead management system</li>
                  </ul>
                )}
                {selectedRole === 'admin' && (
                  <ul className="small mb-0">
                    <li>Platform management tools</li>
                    <li>User administration</li>
                    <li>System analytics and reporting</li>
                    <li>Compliance monitoring</li>
                  </ul>
                )}
              </div>

              {/* Footer Links */}
              <div className="text-center mt-4">
                <p className="mb-2">
                  Already have an account? <Link to="/login" className="text-primary fw-bold">Sign In</Link>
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

export default Register;