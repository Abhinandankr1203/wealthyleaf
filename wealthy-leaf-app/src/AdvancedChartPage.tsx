import React from 'react';
import AdvancedChart from './AdvancedChart';
import { portfolioPerformance } from './services/investmentData';

const AdvancedChartPage = () => {
  return (
    <div className="container-fluid">
      <div className="row">
        <main className="col-md-12">
          <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
            <h1 className="h2">Advanced Chart</h1>
          </div>
          <div className="card">
            <div className="card-body">
              <AdvancedChart data={portfolioPerformance} type="hybrid" />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdvancedChartPage;
