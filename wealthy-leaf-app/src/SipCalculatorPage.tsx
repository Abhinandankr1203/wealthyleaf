import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const SipCalculatorPage: React.FC = () => {
  const [monthlyInvestment, setMonthlyInvestment] = useState<number>(5000);
  const [expectedReturn, setExpectedReturn] = useState<number>(12);
  const [timePeriod, setTimePeriod] = useState<number>(10);
  const [inflationRate, setInflationRate] = useState<number>(6);
  const [calculationType, setCalculationType] = useState<'sip' | 'goal'>('sip');
  const [targetAmount, setTargetAmount] = useState<number>(1000000);

  const [results, setResults] = useState({
    totalInvestment: 0,
    maturityAmount: 0,
    wealthGained: 0,
    realValue: 0
  });

  const calculateSIP = () => {
    const monthlyRate = expectedReturn / 100 / 12;
    const totalMonths = timePeriod * 12;
    
    if (calculationType === 'sip') {
      const totalInvestment = monthlyInvestment * totalMonths;
      const maturityAmount = monthlyInvestment * (((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate));
      const wealthGained = maturityAmount - totalInvestment;
      const realValue = maturityAmount / Math.pow(1 + inflationRate / 100, timePeriod);
      
      setResults({
        totalInvestment,
        maturityAmount,
        wealthGained,
        realValue
      });
    } else {
      // Goal-based calculation
      const requiredMonthlyInvestment = targetAmount / (((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate));
      const totalInvestment = requiredMonthlyInvestment * totalMonths;
      const wealthGained = targetAmount - totalInvestment;
      const realValue = targetAmount / Math.pow(1 + inflationRate / 100, timePeriod);
      
      setResults({
        totalInvestment,
        maturityAmount: targetAmount,
        wealthGained,
        realValue
      });
      setMonthlyInvestment(Math.round(requiredMonthlyInvestment));
    }
  };

  useEffect(() => {
    calculateSIP();
  }, [monthlyInvestment, expectedReturn, timePeriod, inflationRate, calculationType, targetAmount]);

  // Generate chart data
  const generateChartData = () => {
    const data = [];
    const monthlyRate = expectedReturn / 100 / 12;
    
    for (let year = 1; year <= timePeriod; year++) {
      const months = year * 12;
      const invested = monthlyInvestment * months;
      const value = monthlyInvestment * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
      
      data.push({
        year,
        invested,
        value: Math.round(value),
        returns: Math.round(value - invested)
      });
    }
    
    return data;
  };

  const chartData = generateChartData();

  const pieData = [
    { name: 'Total Investment', value: results.totalInvestment, color: '#8884d8' },
    { name: 'Wealth Gained', value: results.wealthGained, color: '#82ca9d' }
  ];

  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">SIP Calculator</h1>
        <div className="btn-group">
          <button 
            className={`btn ${calculationType === 'sip' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setCalculationType('sip')}
          >
            SIP Calculator
          </button>
          <button 
            className={`btn ${calculationType === 'goal' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setCalculationType('goal')}
          >
            Goal Planner
          </button>
        </div>
      </div>

      <div className="row">
        {/* Input Panel */}
        <div className="col-md-4">
          <div className="enhanced-card p-4">
            <h5 className="mb-4">
              <i className="fas fa-sliders-h text-primary me-2"></i>
              {calculationType === 'sip' ? 'SIP Parameters' : 'Goal Parameters'}
            </h5>
            
            {calculationType === 'goal' && (
              <div className="mb-4">
                <label className="form-label fw-bold">Target Amount</label>
                <div className="input-group">
                  <span className="input-group-text">₹</span>
                  <input
                    type="number"
                    className="form-control"
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(Number(e.target.value))}
                  />
                </div>
              </div>
            )}

            <div className="mb-4">
              <label className="form-label fw-bold">
                {calculationType === 'sip' ? 'Monthly Investment' : 'Required Monthly SIP'}
              </label>
              <div className="input-group">
                <span className="input-group-text">₹</span>
                <input
                  type="number"
                  className="form-control"
                  value={monthlyInvestment}
                  onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
                  disabled={calculationType === 'goal'}
                />
              </div>
              <div className="form-text">
                Range: ₹500 - ₹1,00,000
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label fw-bold">Expected Annual Return (%)</label>
              <input
                type="range"
                className="form-range"
                min="8"
                max="20"
                step="0.5"
                value={expectedReturn}
                onChange={(e) => setExpectedReturn(Number(e.target.value))}
              />
              <div className="d-flex justify-content-between">
                <small>8%</small>
                <strong>{expectedReturn}%</strong>
                <small>20%</small>
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label fw-bold">Time Period (Years)</label>
              <input
                type="range"
                className="form-range"
                min="1"
                max="30"
                value={timePeriod}
                onChange={(e) => setTimePeriod(Number(e.target.value))}
              />
              <div className="d-flex justify-content-between">
                <small>1 Year</small>
                <strong>{timePeriod} Years</strong>
                <small>30 Years</small>
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label fw-bold">Inflation Rate (%)</label>
              <input
                type="range"
                className="form-range"
                min="3"
                max="10"
                step="0.5"
                value={inflationRate}
                onChange={(e) => setInflationRate(Number(e.target.value))}
              />
              <div className="d-flex justify-content-between">
                <small>3%</small>
                <strong>{inflationRate}%</strong>
                <small>10%</small>
              </div>
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="col-md-8">
          {/* Result Cards */}
          <div className="row mb-4">
            <div className="col-md-6">
              <div className="metric-card">
                <div className="metric-value">₹{results.totalInvestment.toLocaleString()}</div>
                <div className="metric-label">Total Investment</div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="metric-card">
                <div className="metric-value">₹{results.maturityAmount.toLocaleString()}</div>
                <div className="metric-label">Maturity Amount</div>
              </div>
            </div>
          </div>

          <div className="row mb-4">
            <div className="col-md-6">
              <div className="metric-card">
                <div className="metric-value">₹{results.wealthGained.toLocaleString()}</div>
                <div className="metric-label">Wealth Gained</div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="metric-card">
                <div className="metric-value">₹{results.realValue.toLocaleString()}</div>
                <div className="metric-label">Real Value (Inflation Adjusted)</div>
              </div>
            </div>
          </div>

          {/* Charts */}
          <div className="row">
            <div className="col-md-8">
              <div className="chart-container">
                <h6 className="chart-title">Investment Growth Over Time</h6>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis />
                    <Tooltip formatter={(value) => `₹${Number(value).toLocaleString()}`} />
                    <Line type="monotone" dataKey="invested" stroke="#8884d8" strokeWidth={2} name="Total Invested" />
                    <Line type="monotone" dataKey="value" stroke="#82ca9d" strokeWidth={2} name="Investment Value" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="col-md-4">
              <div className="chart-container">
                <h6 className="chart-title">Investment Breakdown</h6>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `₹${Number(value).toLocaleString()}`} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-3">
                  <div className="d-flex justify-content-between mb-2">
                    <span><i className="fas fa-circle text-primary me-2"></i>Invested</span>
                    <strong>₹{results.totalInvestment.toLocaleString()}</strong>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span><i className="fas fa-circle text-success me-2"></i>Returns</span>
                    <strong>₹{results.wealthGained.toLocaleString()}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Tools */}
      <div className="row mt-4">
        <div className="col-md-4">
          <div className="enhanced-card p-4 text-center">
            <i className="fas fa-graduation-cap fa-3x text-primary mb-3"></i>
            <h6>Education Planner</h6>
            <p className="text-muted">Plan for your child's education expenses</p>
            <button className="btn btn-outline-primary">Calculate</button>
          </div>
        </div>
        <div className="col-md-4">
          <div className="enhanced-card p-4 text-center">
            <i className="fas fa-home fa-3x text-success mb-3"></i>
            <h6>Home Loan Planner</h6>
            <p className="text-muted">Plan for your dream home down payment</p>
            <button className="btn btn-outline-success">Calculate</button>
          </div>
        </div>
        <div className="col-md-4">
          <div className="enhanced-card p-4 text-center">
            <i className="fas fa-umbrella fa-3x text-info mb-3"></i>
            <h6>Retirement Planner</h6>
            <p className="text-muted">Secure your retirement with SIP planning</p>
            <button className="btn btn-outline-info">Calculate</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SipCalculatorPage;