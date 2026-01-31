import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4">
            <h5 className="fw-bold">WealthyLeaf</h5>
            <p>
              Invest in your future with confidence. We are here to help you
              grow your wealth.
            </p>
          </div>
          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="fw-bold">Products</h5>
            <ul className="list-unstyled">
              <li><Link to="#" className="text-white text-decoration-none">Mutual Funds</Link></li>
            </ul>
          </div>
          <div className="col-lg-2 col-md-6 mb-4">
            <h5 className="fw-bold">Company</h5>
            <ul className="list-unstyled">
              <li><Link to="#" className="text-white text-decoration-none">About Us</Link></li>
              <li><Link to="#" className="text-white text-decoration-none">Careers</Link></li>
              <li><Link to="#" className="text-white text-decoration-none">Contact Us</Link></li>
            </ul>
          </div>
          <div className="col-lg-4 mb-4">
            <h5 className="fw-bold">Follow Us</h5>
            <div>
              <a href="#" className="text-white me-3"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="text-white me-3"><i className="fab fa-twitter"></i></a>
              <a href="#" className="text-white me-3"><i className="fab fa-linkedin-in"></i></a>
              <a href="#" className="text-white"><i className="fab fa-instagram"></i></a>
            </div>
          </div>
        </div>
        <hr />
        <div className="text-center">
          <p>&copy; 2025 WealthyLeaf. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
