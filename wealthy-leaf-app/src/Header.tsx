
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import logo from './logo.svg';

interface User {
  id: string;
  role: string;
}

const Header = () => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleAuthChange = () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          // Handle demo tokens
          if (token.endsWith('.demo')) {
            const base64Payload = token.split('.')[1];
            const payload = JSON.parse(atob(base64Payload));
            setUser(payload);
          } else {
            // Handle real JWT tokens
            const decodedToken = jwtDecode<User>(token);
            setUser(decodedToken);
          }
        } catch (error) {
          console.error('Token decode error:', error);
          localStorage.removeItem('token');
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    handleAuthChange(); // Initial check

    window.addEventListener('auth-change', handleAuthChange);

    return () => {
      window.removeEventListener('auth-change', handleAuthChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    window.dispatchEvent(new Event('auth-change'));
    navigate('/login');
  };

  const getDashboardLink = () => {
    if (!user) return '/';
    switch (user.role) {
      case 'investor':
        return '/investor';
      case 'broker':
        return '/broker';
      case 'admin':
        return '/admin';
      default:
        return '/';
    }
  };

  return (
    <header className="header-modern py-3">
      <div className="container d-flex justify-content-between align-items-center">
        <Link className="navbar-brand d-flex align-items-center text-decoration-none" to={getDashboardLink()}>
          <div className="logo-circle me-2 d-flex align-items-center justify-content-center">
            <i className="fas fa-leaf text-success"></i>
          </div>
          <span className="brand-text fw-bold">WealthyLeaf</span>
        </Link>
        
        <div className="d-flex align-items-center">
          {user ? (
            <div className="d-flex align-items-center gap-2">
              <Link 
                className="btn btn-outline-secondary btn-sm" 
                to={getDashboardLink()}
              >
                <i className="fas fa-tachometer-alt me-2"></i>
                Dashboard
              </Link>
              <span className="badge bg-primary px-3 py-2">
                {user.role === 'investor' ? 'Investor' : 
                 user.role === 'broker' ? 'Broker' : 'Admin'}
              </span>
              <button 
                className="btn btn-outline-danger btn-sm" 
                onClick={handleLogout}
                title="Logout"
              >
                <i className="fas fa-sign-out-alt me-2"></i>
                Logout
              </button>
            </div>
          ) : (
            <>
              <div className="btn-group me-3">
                <button 
                  type="button" 
                  className="btn btn-outline-secondary dropdown-toggle" 
                  data-bs-toggle="dropdown"
                >
                  <i className="fas fa-eye me-2"></i>
                  Quick Access
                </button>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item d-flex align-items-center" to="/investor">
                      <i className="fas fa-user me-2 text-primary"></i>
                      Investor Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item d-flex align-items-center" to="/broker">
                      <i className="fas fa-briefcase me-2 text-success"></i>
                      Broker Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item d-flex align-items-center" to="/admin">
                      <i className="fas fa-cog me-2 text-warning"></i>
                      Admin Dashboard
                    </Link>
                  </li>
                </ul>
              </div>
              <Link to="/login" className="btn btn-outline-primary me-2">
                <i className="fas fa-sign-in-alt me-2"></i>
                Login
              </Link>
              <Link to="/register" className="btn btn-primary">
                <i className="fas fa-user-plus me-2"></i>
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
