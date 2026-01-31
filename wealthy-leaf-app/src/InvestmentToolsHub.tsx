import React, { useState } from 'react';

interface CalculatorResult {
  monthlyInvestment?: number;
  futureValue?: number;
  totalInvestment?: number;
  totalReturns?: number;
  maturityAmount?: number;
  requiredCorpus?: number;
}

const InvestmentToolsHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState('sip');
  const [sipData, setSipData] = useState({
    monthlyAmount: 5000,
    annualReturn: 12,
    years: 10
  });
  const [lumpSumData, setLumpSumData] = useState({
    amount: 100000,
    annualReturn: 12,
    years: 10
  });
  const [goalData, setGoalData] = useState({
    targetAmount: 1000000,
    years: 10,
    annualReturn: 12
  });
  const [retirementData, setRetirementData] = useState({
    currentAge: 30,
    retirementAge: 60,
    monthlyExpenses: 50000,
    inflationRate: 6,
    returnRate: 12
  });

  const calculateSIP = (): CalculatorResult => {
    const monthlyRate = sipData.annualReturn / 100 / 12;
    const months = sipData.years * 12;
    const futureValue = sipData.monthlyAmount * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
    const totalInvestment = sipData.monthlyAmount * months;
    const totalReturns = futureValue - totalInvestment;
    
    return {
      futureValue: Math.round(futureValue),
      totalInvestment,
      totalReturns: Math.round(totalReturns)
    };
  };

  const calculateLumpSum = (): CalculatorResult => {
    const futureValue = lumpSumData.amount * Math.pow(1 + lumpSumData.annualReturn / 100, lumpSumData.years);
    const totalReturns = futureValue - lumpSumData.amount;
    
    return {
      futureValue: Math.round(futureValue),
      totalInvestment: lumpSumData.amount,
      totalReturns: Math.round(totalReturns)
    };
  };

  const calculateGoalSIP = (): CalculatorResult => {
    const monthlyRate = goalData.annualReturn / 100 / 12;
    const months = goalData.years * 12;
    const monthlyInvestment = goalData.targetAmount / (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
    
    return {
      monthlyInvestment: Math.round(monthlyInvestment),
      futureValue: goalData.targetAmount,
      totalInvestment: Math.round(monthlyInvestment * months)
    };
  };

  const calculateRetirement = (): CalculatorResult => {
    const yearsToRetirement = retirementData.retirementAge - retirementData.currentAge;
    const inflationRate = retirementData.inflationRate / 100;
    const returnRate = retirementData.returnRate / 100;
    
    // Future monthly expenses adjusted for inflation
    const futureMonthlyExpenses = retirementData.monthlyExpenses * Math.pow(1 + inflationRate, yearsToRetirement);
    
    // Assuming 25 years post retirement
    const yearsPostRetirement = 25;
    const requiredCorpus = futureMonthlyExpenses * 12 * yearsPostRetirement;
    
    // Monthly SIP required
    const monthlyRate = returnRate / 12;
    const months = yearsToRetirement * 12;
    const monthlyInvestment = requiredCorpus / (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
    
    return {
      requiredCorpus: Math.round(requiredCorpus),
      monthlyInvestment: Math.round(monthlyInvestment),
      futureValue: Math.round(requiredCorpus)
    };
  };

  const tools = [
    {
      id: 'sip',
      name: 'SIP Calculator',
      icon: '📈',
      description: 'Calculate returns on your systematic investment plan'
    },
    {
      id: 'lumpsum',
      name: 'Lump Sum Calculator',
      icon: '💰',
      description: 'Calculate returns on one-time investment'
    },
    {
      id: 'goal',
      name: 'Goal Planning',
      icon: '🎯',
      description: 'Calculate SIP needed to achieve your financial goals'
    },
    {
      id: 'retirement',
      name: 'Retirement Planner',
      icon: '🏖️',
      description: 'Plan your retirement corpus and monthly investments'
    },
    {
      id: 'tax',
      name: 'Tax Calculator',
      icon: '📊',
      description: 'Calculate tax implications of your investments'
    },
    {
      id: 'comparison',
      name: 'Fund Comparison',
      icon: '⚖️',
      description: 'Compare mutual funds side by side'
    }
  ];

  const renderCalculator = () => {
    switch (activeTab) {
      case 'sip':
        const sipResult = calculateSIP();
        return (
          <div className="row">
            <div className="col-md-6">
              <div className="card">
                <div className="card-header">
                  <h5>📈 SIP Calculator</h5>
                </div>
                <div className="card-body">
                  <div className="mb-3">
                    <label className="form-label">Monthly Investment (₹)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={sipData.monthlyAmount}
                      onChange={(e) => setSipData({...sipData, monthlyAmount: Number(e.target.value)})}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Expected Annual Return (%)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={sipData.annualReturn}
                      onChange={(e) => setSipData({...sipData, annualReturn: Number(e.target.value)})}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Investment Period (Years)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={sipData.years}
                      onChange={(e) => setSipData({...sipData, years: Number(e.target.value)})}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card">
                <div className="card-header">
                  <h5>Results</h5>
                </div>
                <div className="card-body">
                  <div className="row mb-3">
                    <div className="col-6">
                      <div className="text-center p-3 bg-light rounded">
                        <h6 className="text-muted">Total Investment</h6>
                        <h4 className="text-primary">₹{sipResult.totalInvestment?.toLocaleString()}</h4>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="text-center p-3 bg-light rounded">
                        <h6 className="text-muted">Future Value</h6>
                        <h4 className="text-success">₹{sipResult.futureValue?.toLocaleString()}</h4>
                      </div>
                    </div>
                  </div>
                  <div className="text-center p-3 bg-success text-white rounded">
                    <h6>Total Returns</h6>
                    <h3>₹{sipResult.totalReturns?.toLocaleString()}</h3>
                  </div>
                  <div className="mt-3">
                    <canvas id="sipChart" width="400" height="200"></canvas>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'lumpsum':
        const lumpSumResult = calculateLumpSum();
        return (
          <div className="row">
            <div className="col-md-6">
              <div className="card">
                <div className="card-header">
                  <h5>💰 Lump Sum Calculator</h5>
                </div>
                <div className="card-body">
                  <div className="mb-3">
                    <label className="form-label">Investment Amount (₹)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={lumpSumData.amount}
                      onChange={(e) => setLumpSumData({...lumpSumData, amount: Number(e.target.value)})}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Expected Annual Return (%)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={lumpSumData.annualReturn}
                      onChange={(e) => setLumpSumData({...lumpSumData, annualReturn: Number(e.target.value)})}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Investment Period (Years)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={lumpSumData.years}
                      onChange={(e) => setLumpSumData({...lumpSumData, years: Number(e.target.value)})}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card">
                <div className="card-header">
                  <h5>Results</h5>
                </div>
                <div className="card-body">
                  <div className="row mb-3">
                    <div className="col-6">
                      <div className="text-center p-3 bg-light rounded">
                        <h6 className="text-muted">Initial Investment</h6>
                        <h4 className="text-primary">₹{lumpSumResult.totalInvestment?.toLocaleString()}</h4>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="text-center p-3 bg-light rounded">
                        <h6 className="text-muted">Future Value</h6>
                        <h4 className="text-success">₹{lumpSumResult.futureValue?.toLocaleString()}</h4>
                      </div>
                    </div>
                  </div>
                  <div className="text-center p-3 bg-success text-white rounded">
                    <h6>Total Returns</h6>
                    <h3>₹{lumpSumResult.totalReturns?.toLocaleString()}</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'goal':
        const goalResult = calculateGoalSIP();
        return (
          <div className="row">
            <div className="col-md-6">
              <div className="card">
                <div className="card-header">
                  <h5>🎯 Goal Planning Calculator</h5>
                </div>
                <div className="card-body">
                  <div className="mb-3">
                    <label className="form-label">Target Amount (₹)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={goalData.targetAmount}
                      onChange={(e) => setGoalData({...goalData, targetAmount: Number(e.target.value)})}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Time Period (Years)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={goalData.years}
                      onChange={(e) => setGoalData({...goalData, years: Number(e.target.value)})}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Expected Annual Return (%)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={goalData.annualReturn}
                      onChange={(e) => setGoalData({...goalData, annualReturn: Number(e.target.value)})}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card">
                <div className="card-header">
                  <h5>Results</h5>
                </div>
                <div className="card-body">
                  <div className="text-center p-4 bg-primary text-white rounded mb-3">
                    <h6>Required Monthly SIP</h6>
                    <h2>₹{goalResult.monthlyInvestment?.toLocaleString()}</h2>
                  </div>
                  <div className="row">
                    <div className="col-6">
                      <div className="text-center p-3 bg-light rounded">
                        <h6 className="text-muted">Total Investment</h6>
                        <h5>₹{goalResult.totalInvestment?.toLocaleString()}</h5>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="text-center p-3 bg-light rounded">
                        <h6 className="text-muted">Target Amount</h6>
                        <h5>₹{goalResult.futureValue?.toLocaleString()}</h5>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'retirement':
        const retirementResult = calculateRetirement();
        return (
          <div className="row">
            <div className="col-md-6">
              <div className="card">
                <div className="card-header">
                  <h5>🏖️ Retirement Planner</h5>
                </div>
                <div className="card-body">
                  <div className="mb-3">
                    <label className="form-label">Current Age</label>
                    <input
                      type="number"
                      className="form-control"
                      value={retirementData.currentAge}
                      onChange={(e) => setRetirementData({...retirementData, currentAge: Number(e.target.value)})}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Retirement Age</label>
                    <input
                      type="number"
                      className="form-control"
                      value={retirementData.retirementAge}
                      onChange={(e) => setRetirementData({...retirementData, retirementAge: Number(e.target.value)})}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Current Monthly Expenses (₹)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={retirementData.monthlyExpenses}
                      onChange={(e) => setRetirementData({...retirementData, monthlyExpenses: Number(e.target.value)})}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Inflation Rate (%)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={retirementData.inflationRate}
                      onChange={(e) => setRetirementData({...retirementData, inflationRate: Number(e.target.value)})}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Expected Return Rate (%)</label>
                    <input
                      type="number"
                      className="form-control"
                      value={retirementData.returnRate}
                      onChange={(e) => setRetirementData({...retirementData, returnRate: Number(e.target.value)})}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card">
                <div className="card-header">
                  <h5>Results</h5>
                </div>
                <div className="card-body">
                  <div className="text-center p-3 bg-warning text-dark rounded mb-3">
                    <h6>Required Retirement Corpus</h6>
                    <h3>₹{(retirementResult.requiredCorpus! / 10000000).toFixed(1)} Cr</h3>
                  </div>
                  <div className="text-center p-3 bg-primary text-white rounded mb-3">
                    <h6>Monthly SIP Required</h6>
                    <h3>₹{retirementResult.monthlyInvestment?.toLocaleString()}</h3>
                  </div>
                  <div className="alert alert-info">
                    <small>
                      <strong>Note:</strong> Calculations assume 25 years post-retirement and current inflation rates.
                    </small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-5">
            <h4>Select a tool to get started</h4>
            <p className="text-muted">Choose from our comprehensive suite of investment calculators</p>
          </div>
        );
    }
  };

  return (
    <div className="investment-tools-hub">
      <div className="container-fluid p-4">
        <div className="row mb-4">
          <div className="col-12">
            <h2 className="mb-3">Investment Tools Hub</h2>
            <p className="text-muted">Comprehensive calculators and tools to plan your investments</p>
          </div>
        </div>

        {/* Tools Navigation */}
        <div className="row mb-4">
          {tools.map(tool => (
            <div key={tool.id} className="col-lg-2 col-md-4 col-sm-6 mb-3">
              <div 
                className={`card h-100 cursor-pointer ${activeTab === tool.id ? 'border-primary bg-light' : ''}`}
                onClick={() => setActiveTab(tool.id)}
                style={{ cursor: 'pointer' }}
              >
                <div className="card-body text-center">
                  <div style={{ fontSize: '2rem' }} className="mb-2">{tool.icon}</div>
                  <h6 className="card-title">{tool.name}</h6>
                  <small className="text-muted">{tool.description}</small>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Calculator Content */}
        <div className="calculator-content">
          {renderCalculator()}
        </div>

        {/* Quick Tips */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h5>💡 Investment Tips</h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-3">
                    <div className="text-center p-3">
                      <div className="mb-2" style={{ fontSize: '2rem' }}>🎯</div>
                      <h6>Set Clear Goals</h6>
                      <small className="text-muted">Define specific financial objectives with timelines</small>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="text-center p-3">
                      <div className="mb-2" style={{ fontSize: '2rem' }}>📈</div>
                      <h6>Start Early</h6>
                      <small className="text-muted">Benefit from the power of compounding</small>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="text-center p-3">
                      <div className="mb-2" style={{ fontSize: '2rem' }}>🔄</div>
                      <h6>Stay Consistent</h6>
                      <small className="text-muted">Regular investments yield better results</small>
                    </div>
                  </div>
                  <div className="col-md-3">
                    <div className="text-center p-3">
                      <div className="mb-2" style={{ fontSize: '2rem' }}>⚖️</div>
                      <h6>Diversify</h6>
                      <small className="text-muted">Spread risk across different asset classes</small>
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

export default InvestmentToolsHub;