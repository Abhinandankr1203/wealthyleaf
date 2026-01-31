// TypeScript module declaration
export {};

import React from 'react';

interface BrokerBusinessIntelligenceProps {}

const BrokerBusinessIntelligence: React.FC<BrokerBusinessIntelligenceProps> = () => {
  return (
    <div className="broker-business-intelligence">
      <div className="container-fluid p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">📊 Business Intelligence</h2>
          <button className="btn btn-success">
            <i className="fas fa-download me-2"></i>Export Report
          </button>
        </div>

        {/* Key Metrics Overview */}
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="card bg-primary text-white">
              <div className="card-body text-center">
                <h6>Total Revenue</h6>
                <h4>₹5.2L</h4>
                <small>+15.2% growth</small>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-success text-white">
              <div className="card-body text-center">
                <h6>Total AUM</h6>
                <h4>₹52Cr</h4>
                <small>+12.3% growth</small>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-info text-white">
              <div className="card-body text-center">
                <h6>Total Clients</h6>
                <h4>610</h4>
                <small>+8.5% growth</small>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-warning text-white">
              <div className="card-body text-center">
                <h6>Trail Commission</h6>
                <h4>61.2%</h4>
                <small>of total revenue</small>
              </div>
            </div>
          </div>
        </div>

        {/* Business Intelligence Content */}
        <div className="row">
          <div className="col-md-8">
            <div className="card">
              <div className="card-header">
                <h5>Revenue Trend Analysis</h5>
              </div>
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-center" style={{ height: '300px' }}>
                  <div className="text-center">
                    <i className="fas fa-chart-line fa-3x text-primary mb-3"></i>
                    <h5>Revenue Analytics</h5>
                    <p className="text-muted">Comprehensive business intelligence dashboard</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-header">
                <h5>Key Insights</h5>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <h6><i className="fas fa-trophy text-warning me-2"></i>Top Performance</h6>
                  <p className="small mb-0">Axis Mutual Fund leads with 1.62% commission rate</p>
                </div>
                <div className="mb-3">
                  <h6><i className="fas fa-users text-success me-2"></i>Client Growth</h6>
                  <p className="small mb-0">HNI segment shows highest potential for expansion</p>
                </div>
                <div className="mb-3">
                  <h6><i className="fas fa-chart-line text-info me-2"></i>Revenue Trend</h6>
                  <p className="small mb-0">Consistent growth across all commission types</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Client Segmentation */}
        <div className="row mt-4">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h5>Client Segmentation Overview</h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-3">
                    <div className="text-center p-3 border rounded">
                      <h6>HNI (&gt;50L)</h6>
                      <h4 className="text-primary">25</h4>
                      <small className="text-muted">₹125Cr AUM</small>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="text-center p-3 border rounded">
                      <h6>Affluent (10-50L)</h6>
                      <h4 className="text-success">85</h4>
                      <small className="text-muted">₹255Cr AUM</small>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="text-center p-3 border rounded">
                      <h6>Mass (2-10L)</h6>
                      <h4 className="text-warning">180</h4>
                      <small className="text-muted">₹108Cr AUM</small>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="text-center p-3 border rounded">
                      <h6>Retail (&lt;2L)</h6>
                      <h4 className="text-info">320</h4>
                      <small className="text-muted">₹32Cr AUM</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrokerBusinessIntelligence;