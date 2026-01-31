import React, { useState, useEffect } from 'react';
import { cacheService } from '../services/cacheService';

interface PerformanceMonitorProps {
  show: boolean;
  onClose: () => void;
}

const PerformanceMonitor: React.FC<PerformanceMonitorProps> = ({ show, onClose }) => {
  const [cacheInfo, setCacheInfo] = useState<any>({});
  const [loadingTimes, setLoadingTimes] = useState<any>({});

  useEffect(() => {
    if (show) {
      const info = cacheService.getCacheInfo();
      setCacheInfo(info);
      
      // Get loading times from sessionStorage
      const times = {
        fundExplorer: sessionStorage.getItem('fundExplorerLoadTime'),
        investPage: sessionStorage.getItem('investPageLoadTime'),
        fundComparison: sessionStorage.getItem('fundComparisonLoadTime')
      };
      setLoadingTimes(times);
    }
  }, [show]);

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
  };

  if (!show) return null;

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              <i className="fas fa-tachometer-alt text-primary me-2"></i>
              Performance Monitor
            </h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            {/* Cache Information */}
            <div className="mb-4">
              <h6 className="mb-3">
                <i className="fas fa-database text-info me-2"></i>
                Cache Status
              </h6>
              <div className="table-responsive">
                <table className="table table-sm">
                  <thead>
                    <tr>
                      <th>Cache Key</th>
                      <th>Size</th>
                      <th>Age</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(cacheInfo).map(([key, info]: [string, any]) => (
                      <tr key={key}>
                        <td>{key}</td>
                        <td>{info.size ? formatBytes(info.size) : 'N/A'}</td>
                        <td>{info.age ? formatTime(info.age) : 'N/A'}</td>
                        <td>
                          <span className={`badge ${info.valid ? 'bg-success' : 'bg-danger'}`}>
                            {info.valid ? 'Valid' : 'Expired'}
                          </span>
                        </td>
                        <td>
                          <button 
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => {
                              cacheService.clearCache(key);
                              setCacheInfo(cacheService.getCacheInfo());
                            }}
                          >
                            Clear
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Loading Times */}
            <div className="mb-4">
              <h6 className="mb-3">
                <i className="fas fa-clock text-warning me-2"></i>
                Recent Loading Times
              </h6>
              <div className="row">
                {Object.entries(loadingTimes).map(([page, time]) => (
                  <div key={page} className="col-md-4 mb-2">
                    <div className="card">
                      <div className="card-body text-center">
                        <h6 className="card-title text-capitalize">{page.replace(/([A-Z])/g, ' $1')}</h6>
                        <p className="card-text">
                          {time ? `${time}ms` : 'No data'}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Performance Tips */}
            <div className="alert alert-info">
              <h6 className="alert-heading">
                <i className="fas fa-lightbulb me-2"></i>
                Performance Tips
              </h6>
              <ul className="mb-0">
                <li>Cache is automatically refreshed every 5-10 minutes</li>
                <li>Clear cache if you're experiencing stale data</li>
                <li>Demo data loads instantly when API is slow</li>
                <li>Search within cached data is much faster</li>
              </ul>
            </div>
          </div>
          <div className="modal-footer">
            <button 
              className="btn btn-warning"
              onClick={() => {
                cacheService.clearAllCache();
                setCacheInfo({});
                sessionStorage.clear();
                setLoadingTimes({});
              }}
            >
              <i className="fas fa-trash me-2"></i>
              Clear All Cache
            </button>
            <button className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerformanceMonitor;