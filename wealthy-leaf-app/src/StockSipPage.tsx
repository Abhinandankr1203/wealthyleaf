import React from 'react';

const StockSipPage: React.FC = () => {
  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">SIP Management</h1>
      </div>
      <div className="enhanced-card p-4 text-center">
        <i className="fas fa-calendar-alt fa-4x text-muted mb-3"></i>
        <h4>SIP Management</h4>
        <p className="text-muted">Manage your Systematic Investment Plans</p>
      </div>
    </div>
  );
};

export default StockSipPage;