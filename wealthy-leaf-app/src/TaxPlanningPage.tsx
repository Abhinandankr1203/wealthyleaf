import React, { useState, useEffect } from 'react';

interface TaxTransaction {
  id: string;
  date: string;
  fundName: string;
  type: 'purchase' | 'redemption';
  amount: number;
  units: number;
  nav: number;
  holdingPeriod: number;
  taxType: 'STCG' | 'LTCG' | 'exempt';
  taxAmount: number;
  financialYear: string;
}

interface TaxSummary {
  financialYear: string;
  stcg: number;
  ltcg: number;
  exemptGains: number;
  totalTax: number;
  elssInvestment: number;
  section80CDeduction: number;
}

const TaxPlanningPage: React.FC = () => {
  const [taxTransactions, setTaxTransactions] = useState<TaxTransaction[]>([]);
  const [taxSummary, setTaxSummary] = useState<TaxSummary[]>([]);
  const [selectedYear, setSelectedYear] = useState('2023-24');
  const [showTaxOptimization, setShowTaxOptimization] = useState(false);

  useEffect(() => {
    // Load demo tax data
    const demoTransactions: TaxTransaction[] = [
      {
        id: '1',
        date: '2023-06-15',
        fundName: 'HDFC Top 100 Fund',
        type: 'redemption',
        amount: 55000,
        units: 500,
        nav: 110,
        holdingPeriod: 8,
        taxType: 'STCG',
        taxAmount: 2250, // 15% on gains
        financialYear: '2023-24'
      },
      {
        id: '2',
        date: '2023-08-20',
        fundName: 'SBI Bluechip Fund',
        type: 'redemption',
        amount: 125000,
        units: 2000,
        nav: 62.5,
        holdingPeriod: 18,
        taxType: 'LTCG',
        taxAmount: 2500, // 10% on gains above 1L
        financialYear: '2023-24'
      },
      {
        id: '3',
        date: '2023-12-10',
        fundName: 'Axis Long Term Equity Fund (ELSS)',
        type: 'redemption',
        amount: 80000,
        units: 700,
        nav: 114.28,
        holdingPeriod: 36,
        taxType: 'exempt',
        taxAmount: 0,
        financialYear: '2023-24'
      }
    ];

    const demoSummary: TaxSummary[] = [
      {
        financialYear: '2023-24',
        stcg: 15000,
        ltcg: 25000,
        exemptGains: 20000,
        totalTax: 6250,
        elssInvestment: 150000,
        section80CDeduction: 150000
      },
      {
        financialYear: '2022-23',
        stcg: 8000,
        ltcg: 18000,
        exemptGains: 15000,
        totalTax: 3000,
        elssInvestment: 100000,
        section80CDeduction: 100000
      }
    ];

    setTaxTransactions(demoTransactions);
    setTaxSummary(demoSummary);
  }, []);

  const getCurrentYearSummary = () => {
    return taxSummary.find(s => s.financialYear === selectedYear) || {
      financialYear: selectedYear,
      stcg: 0,
      ltcg: 0,
      exemptGains: 0,
      totalTax: 0,
      elssInvestment: 0,
      section80CDeduction: 0
    };
  };

  const getFilteredTransactions = () => {
    return taxTransactions.filter(t => t.financialYear === selectedYear);
  };

  const getTaxOptimizationSuggestions = () => {
    const currentSummary = getCurrentYearSummary();
    const suggestions = [];

    if (currentSummary.elssInvestment < 150000) {
      suggestions.push({
        type: 'ELSS Investment',
        description: `Invest ₹${(150000 - currentSummary.elssInvestment).toLocaleString()} more in ELSS funds to maximize Section 80C deduction`,
        potentialSaving: (150000 - currentSummary.elssInvestment) * 0.3,
        priority: 'high'
      });
    }

    if (currentSummary.stcg > 0) {
      suggestions.push({
        type: 'Tax Loss Harvesting',
        description: 'Consider booking losses to offset short-term capital gains',
        potentialSaving: currentSummary.stcg * 0.15,
        priority: 'medium'
      });
    }

    if (currentSummary.ltcg > 100000) {
      suggestions.push({
        type: 'LTCG Planning',
        description: 'Plan redemptions to stay within ₹1L LTCG exemption limit',
        potentialSaving: (currentSummary.ltcg - 100000) * 0.1,
        priority: 'medium'
      });
    }

    return suggestions;
  };

  const exportTaxReport = () => {
    const currentSummary = getCurrentYearSummary();
    const transactions = getFilteredTransactions();
    
    const csvContent = [
      ['Tax Report for Financial Year', selectedYear],
      [''],
      ['Summary'],
      ['Short Term Capital Gains', currentSummary.stcg],
      ['Long Term Capital Gains', currentSummary.ltcg],
      ['Exempt Gains', currentSummary.exemptGains],
      ['Total Tax Liability', currentSummary.totalTax],
      ['ELSS Investment', currentSummary.elssInvestment],
      ['Section 80C Deduction', currentSummary.section80CDeduction],
      [''],
      ['Transaction Details'],
      ['Date', 'Fund Name', 'Type', 'Amount', 'Holding Period (Months)', 'Tax Type', 'Tax Amount'],
      ...transactions.map(t => [
        t.date,
        t.fundName,
        t.type,
        t.amount,
        t.holdingPeriod,
        t.taxType,
        t.taxAmount
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `tax-report-${selectedYear}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const currentSummary = getCurrentYearSummary();
  const filteredTransactions = getFilteredTransactions();
  const optimizationSuggestions = getTaxOptimizationSuggestions();

  return (
    <div className="tax-planning">
      <div className="container-fluid p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">📊 Tax Planning & Reporting</h2>
          <div className="d-flex gap-2">
            <select
              className="form-select"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              style={{ width: 'auto' }}
            >
              <option value="2023-24">FY 2023-24</option>
              <option value="2022-23">FY 2022-23</option>
              <option value="2021-22">FY 2021-22</option>
            </select>
            <button className="btn btn-success" onClick={exportTaxReport}>
              <i className="fas fa-download me-2"></i>Export Report
            </button>
          </div>
        </div>

        {/* Tax Summary Cards */}
        <div className="row mb-4">
          <div className="col-md-2">
            <div className="card bg-danger text-white">
              <div className="card-body text-center">
                <h6>STCG</h6>
                <h4>₹{currentSummary.stcg.toLocaleString()}</h4>
                <small>15% Tax Rate</small>
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card bg-warning text-white">
              <div className="card-body text-center">
                <h6>LTCG</h6>
                <h4>₹{currentSummary.ltcg.toLocaleString()}</h4>
                <small>10% above ₹1L</small>
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card bg-success text-white">
              <div className="card-body text-center">
                <h6>Exempt Gains</h6>
                <h4>₹{currentSummary.exemptGains.toLocaleString()}</h4>
                <small>ELSS & Others</small>
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card bg-primary text-white">
              <div className="card-body text-center">
                <h6>Total Tax</h6>
                <h4>₹{currentSummary.totalTax.toLocaleString()}</h4>
                <small>Payable</small>
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card bg-info text-white">
              <div className="card-body text-center">
                <h6>ELSS Investment</h6>
                <h4>₹{currentSummary.elssInvestment.toLocaleString()}</h4>
                <small>Section 80C</small>
              </div>
            </div>
          </div>
          <div className="col-md-2">
            <div className="card bg-gradient-success text-white">
              <div className="card-body text-center">
                <h6>Tax Saved</h6>
                <h4>₹{(currentSummary.section80CDeduction * 0.3).toLocaleString()}</h4>
                <small>30% of 80C</small>
              </div>
            </div>
          </div>
        </div>

        {/* Tax Optimization */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card">
              <div className="card-header d-flex justify-content-between align-items-center">
                <h5>💡 Tax Optimization Suggestions</h5>
                <button
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => setShowTaxOptimization(!showTaxOptimization)}
                >
                  {showTaxOptimization ? 'Hide' : 'Show'} Suggestions
                </button>
              </div>
              {showTaxOptimization && (
                <div className="card-body">
                  {optimizationSuggestions.length > 0 ? (
                    <div className="row">
                      {optimizationSuggestions.map((suggestion, index) => (
                        <div key={index} className="col-md-4 mb-3">
                          <div className={`card border-${suggestion.priority === 'high' ? 'danger' : 'warning'}`}>
                            <div className="card-body">
                              <h6 className={`card-title text-${suggestion.priority === 'high' ? 'danger' : 'warning'}`}>
                                {suggestion.type}
                              </h6>
                              <p className="card-text small">{suggestion.description}</p>
                              <div className="d-flex justify-content-between align-items-center">
                                <span className="badge bg-success">
                                  Save ₹{suggestion.potentialSaving.toLocaleString()}
                                </span>
                                <span className={`badge bg-${suggestion.priority === 'high' ? 'danger' : 'warning'}`}>
                                  {suggestion.priority.toUpperCase()}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-3">
                      <i className="fas fa-check-circle fa-2x text-success mb-2"></i>
                      <h6>Great! Your tax planning looks optimized for this year.</h6>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Capital Gains Breakdown */}
        <div className="row mb-4">
          <div className="col-md-6">
            <div className="card">
              <div className="card-header">
                <h5>Capital Gains Breakdown</h5>
              </div>
              <div className="card-body">
                <canvas id="capitalGainsChart" width="400" height="300"></canvas>
                <div className="mt-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span>Short Term Capital Gains (STCG)</span>
                    <span className="fw-bold text-danger">₹{currentSummary.stcg.toLocaleString()}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Long Term Capital Gains (LTCG)</span>
                    <span className="fw-bold text-warning">₹{currentSummary.ltcg.toLocaleString()}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Exempt Gains</span>
                    <span className="fw-bold text-success">₹{currentSummary.exemptGains.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card">
              <div className="card-header">
                <h5>Tax Liability Analysis</h5>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span>STCG Tax (15%)</span>
                    <span>₹{(currentSummary.stcg * 0.15).toLocaleString()}</span>
                  </div>
                  <div className="progress mb-3">
                    <div className="progress-bar bg-danger" style={{ width: '60%' }}></div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span>LTCG Tax (10% above ₹1L)</span>
                    <span>₹{Math.max(0, (currentSummary.ltcg - 100000) * 0.1).toLocaleString()}</span>
                  </div>
                  <div className="progress mb-3">
                    <div className="progress-bar bg-warning" style={{ width: '40%' }}></div>
                  </div>
                </div>
                <div className="border-top pt-3">
                  <div className="d-flex justify-content-between">
                    <strong>Total Tax Liability</strong>
                    <strong className="text-primary">₹{currentSummary.totalTax.toLocaleString()}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Transaction Details */}
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h5>Tax Relevant Transactions - {selectedYear}</h5>
              </div>
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Date</th>
                        <th>Fund Name</th>
                        <th>Type</th>
                        <th>Amount</th>
                        <th>Holding Period</th>
                        <th>Tax Type</th>
                        <th>Tax Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTransactions.map(transaction => (
                        <tr key={transaction.id}>
                          <td>{new Date(transaction.date).toLocaleDateString()}</td>
                          <td>{transaction.fundName}</td>
                          <td>
                            <span className={`badge ${transaction.type === 'purchase' ? 'bg-success' : 'bg-warning'}`}>
                              {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                            </span>
                          </td>
                          <td>₹{transaction.amount.toLocaleString()}</td>
                          <td>{transaction.holdingPeriod} months</td>
                          <td>
                            <span className={`badge ${
                              transaction.taxType === 'STCG' ? 'bg-danger' :
                              transaction.taxType === 'LTCG' ? 'bg-warning' : 'bg-success'
                            }`}>
                              {transaction.taxType}
                            </span>
                          </td>
                          <td className="fw-bold">
                            {transaction.taxAmount > 0 ? `₹${transaction.taxAmount.toLocaleString()}` : 'Exempt'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tax Planning Tips */}
        <div className="row mt-4">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h5>📚 Tax Planning Tips</h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-3">
                    <div className="text-center p-3">
                      <i className="fas fa-calendar-alt fa-2x text-primary mb-2"></i>
                      <h6>Hold for Long Term</h6>
                      <small className="text-muted">Hold equity funds for &gt;1 year to get LTCG benefits</small>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="text-center p-3">
                      <i className="fas fa-shield-alt fa-2x text-success mb-2"></i>
                      <h6>Invest in ELSS</h6>
                      <small className="text-muted">Get Section 80C deduction up to ₹1.5L</small>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="text-center p-3">
                      <i className="fas fa-balance-scale fa-2x text-warning mb-2"></i>
                      <h6>Tax Loss Harvesting</h6>
                      <small className="text-muted">Book losses to offset capital gains</small>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="text-center p-3">
                      <i className="fas fa-chart-line fa-2x text-info mb-2"></i>
                      <h6>Plan Redemptions</h6>
                      <small className="text-muted">Time your redemptions for tax efficiency</small>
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

export default TaxPlanningPage;