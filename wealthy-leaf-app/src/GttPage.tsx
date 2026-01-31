import React from 'react';

const GttPage: React.FC = () => {
  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">GTT Orders</h1>
      </div>
      <div className="enhanced-card p-4 text-center">
        <i className="fas fa-clock fa-4x text-muted mb-3"></i>
        <h4>Good Till Triggered Orders</h4>
        <p className="text-muted">Manage your conditional orders</p>
      </div>
    </div>
  );
};

export default GttPage;