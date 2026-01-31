import React, { useState, useEffect } from 'react';
import { amfiDataService } from '../services/amfiDataService';

const AMFIDataTest: React.FC = () => {
  const [funds, setFunds] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [testResults, setTestResults] = useState<any>({});

  useEffect(() => {
    testAMFIConnection();
  }, []);

  const testAMFIConnection = async () => {
    setLoading(true);
    setError('');
    
    const results: any = {
      timestamp: new Date().toISOString(),
      tests: []
    };

    try {
      // Test 1: Direct AMFI service
      console.log('🧪 Testing direct AMFI service...');
      const startTime = performance.now();
      
      try {
        const amfiFunds = await amfiDataService.getAllFunds();
        const loadTime = performance.now() - startTime;
        
        results.tests.push({
          name: 'Direct AMFI Service',
          status: 'success',
          fundsCount: amfiFunds.length,
          loadTime: Math.round(loadTime),
          sample: amfiFunds.slice(0, 3)
        });
        
        setFunds(amfiFunds.slice(0, 10)); // Show first 10 funds
        
      } catch (amfiError) {
        results.tests.push({
          name: 'Direct AMFI Service',
          status: 'failed',
          error: amfiError instanceof Error ? amfiError.message : String(amfiError),
          loadTime: Math.round(performance.now() - startTime)
        });
      }

      // Test 2: Netlify Function
      try {
        console.log('🧪 Testing Netlify function...');
        const netlifyStart = performance.now();
        const response = await fetch('/.netlify/functions/amfi-data');
        
        if (response.ok) {
          const data = await response.json();
          const netlifyTime = performance.now() - netlifyStart;
          
          results.tests.push({
            name: 'Netlify Function',
            status: 'success',
            fundsCount: data.data?.length || 0,
            loadTime: Math.round(netlifyTime),
            fallback: data.fallback || false
          });
        } else {
          throw new Error(`HTTP ${response.status}`);
        }
      } catch (netlifyError) {
        results.tests.push({
          name: 'Netlify Function',
          status: 'failed',
          error: netlifyError instanceof Error ? netlifyError.message : String(netlifyError)
        });
      }

      // Test 3: Market Summary
      try {
        console.log('🧪 Testing market summary...');
        const summaryStart = performance.now();
        const summary = await amfiDataService.getMarketSummary();
        const summaryTime = performance.now() - summaryStart;
        
        results.tests.push({
          name: 'Market Summary',
          status: 'success',
          loadTime: Math.round(summaryTime),
          data: summary
        });
      } catch (summaryError) {
        results.tests.push({
          name: 'Market Summary',
          status: 'failed',
          error: summaryError instanceof Error ? summaryError.message : String(summaryError)
        });
      }

      setTestResults(results);
      
    } catch (error) {
      setError(error instanceof Error ? error.message : String(error));
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'success': return 'bg-success';
      case 'failed': return 'bg-danger';
      default: return 'bg-secondary';
    }
  };

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">
                <i className="fas fa-flask text-primary me-2"></i>
                AMFI Data Connection Test
              </h5>
              <button 
                className="btn btn-outline-primary btn-sm"
                onClick={testAMFIConnection}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Testing...
                  </>
                ) : (
                  <>
                    <i className="fas fa-sync me-2"></i>
                    Retest
                  </>
                )}
              </button>
            </div>
            <div className="card-body">
              {loading && (
                <div className="text-center py-4">
                  <div className="spinner-border text-primary mb-3"></div>
                  <p>Testing AMFI data connections...</p>
                </div>
              )}

              {error && (
                <div className="alert alert-danger">
                  <i className="fas fa-exclamation-triangle me-2"></i>
                  {error}
                </div>
              )}

              {testResults.tests && (
                <div className="mb-4">
                  <h6>Test Results</h6>
                  <div className="table-responsive">
                    <table className="table table-sm">
                      <thead>
                        <tr>
                          <th>Test</th>
                          <th>Status</th>
                          <th>Load Time</th>
                          <th>Funds Count</th>
                          <th>Details</th>
                        </tr>
                      </thead>
                      <tbody>
                        {testResults.tests.map((test: any, index: number) => (
                          <tr key={index}>
                            <td>{test.name}</td>
                            <td>
                              <span className={`badge ${getStatusBadge(test.status)}`}>
                                {test.status}
                              </span>
                            </td>
                            <td>{test.loadTime}ms</td>
                            <td>{test.fundsCount || 'N/A'}</td>
                            <td>
                              {test.error && (
                                <small className="text-danger">{test.error}</small>
                              )}
                              {test.fallback && (
                                <small className="text-warning">Using fallback data</small>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {funds.length > 0 && (
                <div>
                  <h6>Sample Funds Data ({funds.length} shown)</h6>
                  <div className="table-responsive">
                    <table className="table table-hover table-sm">
                      <thead className="table-light">
                        <tr>
                          <th>Scheme Name</th>
                          <th>AMC</th>
                          <th>Category</th>
                          <th>NAV</th>
                          <th>1Y Return</th>
                        </tr>
                      </thead>
                      <tbody>
                        {funds.map((fund, index) => (
                          <tr key={index}>
                            <td>
                              <div className="text-truncate" style={{ maxWidth: '300px' }} title={fund.schemeName}>
                                {fund.schemeName}
                              </div>
                            </td>
                            <td>{fund.amc}</td>
                            <td>
                              <span className="badge bg-light text-dark">{fund.category}</span>
                            </td>
                            <td>₹{fund.nav}</td>
                            <td className="text-success">{fund.returns1Y}%</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div className="mt-3">
                <small className="text-muted">
                  <i className="fas fa-info-circle me-1"></i>
                  This test verifies AMFI data connectivity and parsing. 
                  If all tests pass, real mutual fund data is working correctly.
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AMFIDataTest;