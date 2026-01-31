import React, { useState, useEffect } from 'react';

interface Goal {
  id: string;
  name: string;
  type: 'retirement' | 'education' | 'home' | 'emergency' | 'vacation' | 'other';
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  monthlyContribution: number;
  riskProfile: 'conservative' | 'moderate' | 'aggressive';
  status: 'active' | 'paused' | 'completed';
  createdDate: string;
  recommendedFunds: string[];
}

const GoalBasedInvestingPage: React.FC = () => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [showCreateGoal, setShowCreateGoal] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [newGoal, setNewGoal] = useState<Partial<Goal>>({
    type: 'retirement',
    riskProfile: 'moderate',
    status: 'active'
  });

  useEffect(() => {
    // Load demo goals
    const demoGoals: Goal[] = [
      {
        id: '1',
        name: 'Retirement Planning',
        type: 'retirement',
        targetAmount: 5000000,
        currentAmount: 850000,
        targetDate: '2045-12-31',
        monthlyContribution: 15000,
        riskProfile: 'moderate',
        status: 'active',
        createdDate: '2023-01-15',
        recommendedFunds: ['HDFC Equity Fund', 'SBI Bluechip Fund', 'ICICI Prudential Balanced Advantage Fund']
      },
      {
        id: '2',
        name: 'Child Education',
        type: 'education',
        targetAmount: 2500000,
        currentAmount: 320000,
        targetDate: '2035-06-30',
        monthlyContribution: 8000,
        riskProfile: 'moderate',
        status: 'active',
        createdDate: '2023-03-20',
        recommendedFunds: ['Axis Long Term Equity Fund', 'Mirae Asset Large Cap Fund']
      },
      {
        id: '3',
        name: 'Dream Home',
        type: 'home',
        targetAmount: 8000000,
        currentAmount: 1200000,
        targetDate: '2030-12-31',
        monthlyContribution: 25000,
        riskProfile: 'aggressive',
        status: 'active',
        createdDate: '2023-02-10',
        recommendedFunds: ['Parag Parikh Flexi Cap Fund', 'Kotak Small Cap Fund']
      }
    ];
    setGoals(demoGoals);
  }, []);

  const calculateProgress = (goal: Goal) => {
    return Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
  };

  const calculateMonthsRemaining = (targetDate: string) => {
    const target = new Date(targetDate);
    const now = new Date();
    const diffTime = target.getTime() - now.getTime();
    const diffMonths = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 30));
    return Math.max(diffMonths, 0);
  };

  const getGoalIcon = (type: string) => {
    const icons = {
      retirement: '🏖️',
      education: '🎓',
      home: '🏠',
      emergency: '🛡️',
      vacation: '✈️',
      other: '🎯'
    };
    return icons[type as keyof typeof icons] || '🎯';
  };

  const getRequiredMonthlySIP = (goal: Goal) => {
    const monthsRemaining = calculateMonthsRemaining(goal.targetDate);
    const remainingAmount = goal.targetAmount - goal.currentAmount;
    
    if (monthsRemaining <= 0) return 0;
    
    // Simple calculation assuming 12% annual return
    const monthlyReturn = 0.12 / 12;
    const requiredSIP = remainingAmount / (((Math.pow(1 + monthlyReturn, monthsRemaining) - 1) / monthlyReturn) * (1 + monthlyReturn));
    
    return Math.round(requiredSIP);
  };

  const handleCreateGoal = () => {
    if (newGoal.name && newGoal.targetAmount && newGoal.targetDate) {
      const goal: Goal = {
        id: Date.now().toString(),
        name: newGoal.name,
        type: newGoal.type || 'other',
        targetAmount: newGoal.targetAmount,
        currentAmount: 0,
        targetDate: newGoal.targetDate,
        monthlyContribution: newGoal.monthlyContribution || 0,
        riskProfile: newGoal.riskProfile || 'moderate',
        status: 'active',
        createdDate: new Date().toISOString().split('T')[0],
        recommendedFunds: []
      };
      
      setGoals([...goals, goal]);
      setNewGoal({ type: 'retirement', riskProfile: 'moderate', status: 'active' });
      setShowCreateGoal(false);
    }
  };

  return (
    <div className="goal-based-investing">
      <div className="container-fluid p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">Goal-Based Investing</h2>
          <button 
            className="btn btn-primary"
            onClick={() => setShowCreateGoal(true)}
          >
            <i className="fas fa-plus me-2"></i>Create New Goal
          </button>
        </div>

        {/* Goals Overview */}
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="card bg-primary text-white">
              <div className="card-body">
                <h5>Total Goals</h5>
                <h3>{goals.length}</h3>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-success text-white">
              <div className="card-body">
                <h5>Active Goals</h5>
                <h3>{goals.filter(g => g.status === 'active').length}</h3>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-info text-white">
              <div className="card-body">
                <h5>Total Target</h5>
                <h3>₹{(goals.reduce((sum, g) => sum + g.targetAmount, 0) / 100000).toFixed(1)}L</h3>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card bg-warning text-white">
              <div className="card-body">
                <h5>Current Value</h5>
                <h3>₹{(goals.reduce((sum, g) => sum + g.currentAmount, 0) / 100000).toFixed(1)}L</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Goals List */}
        <div className="row">
          {goals.map(goal => (
            <div key={goal.id} className="col-lg-6 mb-4">
              <div className="card h-100">
                <div className="card-header d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center">
                    <span className="me-2" style={{ fontSize: '1.5rem' }}>
                      {getGoalIcon(goal.type)}
                    </span>
                    <h5 className="mb-0">{goal.name}</h5>
                  </div>
                  <span className={`badge ${goal.status === 'active' ? 'bg-success' : 'bg-secondary'}`}>
                    {goal.status}
                  </span>
                </div>
                <div className="card-body">
                  <div className="row mb-3">
                    <div className="col-6">
                      <small className="text-muted">Target Amount</small>
                      <div className="fw-bold">₹{(goal.targetAmount / 100000).toFixed(1)}L</div>
                    </div>
                    <div className="col-6">
                      <small className="text-muted">Current Value</small>
                      <div className="fw-bold text-success">₹{(goal.currentAmount / 100000).toFixed(1)}L</div>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <div className="d-flex justify-content-between mb-1">
                      <small>Progress</small>
                      <small>{calculateProgress(goal).toFixed(1)}%</small>
                    </div>
                    <div className="progress">
                      <div 
                        className="progress-bar bg-success" 
                        style={{ width: `${calculateProgress(goal)}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-6">
                      <small className="text-muted">Target Date</small>
                      <div>{new Date(goal.targetDate).toLocaleDateString()}</div>
                    </div>
                    <div className="col-6">
                      <small className="text-muted">Months Left</small>
                      <div>{calculateMonthsRemaining(goal.targetDate)} months</div>
                    </div>
                  </div>

                  <div className="row mb-3">
                    <div className="col-6">
                      <small className="text-muted">Current SIP</small>
                      <div className="fw-bold">₹{goal.monthlyContribution.toLocaleString()}</div>
                    </div>
                    <div className="col-6">
                      <small className="text-muted">Required SIP</small>
                      <div className="fw-bold text-primary">₹{getRequiredMonthlySIP(goal).toLocaleString()}</div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <small className="text-muted">Risk Profile</small>
                    <div>
                      <span className={`badge ${
                        goal.riskProfile === 'conservative' ? 'bg-success' :
                        goal.riskProfile === 'moderate' ? 'bg-warning' : 'bg-danger'
                      }`}>
                        {goal.riskProfile.charAt(0).toUpperCase() + goal.riskProfile.slice(1)}
                      </span>
                    </div>
                  </div>

                  <div className="d-flex gap-2">
                    <button 
                      className="btn btn-outline-primary btn-sm flex-fill"
                      onClick={() => setSelectedGoal(goal)}
                    >
                      View Details
                    </button>
                    <button className="btn btn-primary btn-sm flex-fill">
                      Invest Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Create Goal Modal */}
        {showCreateGoal && (
          <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Create New Goal</h5>
                  <button 
                    className="btn-close"
                    onClick={() => setShowCreateGoal(false)}
                  ></button>
                </div>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Goal Name</label>
                      <input 
                        type="text"
                        className="form-control"
                        value={newGoal.name || ''}
                        onChange={(e) => setNewGoal({...newGoal, name: e.target.value})}
                        placeholder="e.g., Dream Home, Child Education"
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Goal Type</label>
                      <select 
                        className="form-select"
                        value={newGoal.type}
                        onChange={(e) => setNewGoal({...newGoal, type: e.target.value as Goal['type']})}
                      >
                        <option value="retirement">Retirement</option>
                        <option value="education">Education</option>
                        <option value="home">Home Purchase</option>
                        <option value="emergency">Emergency Fund</option>
                        <option value="vacation">Vacation</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Target Amount (₹)</label>
                      <input 
                        type="number"
                        className="form-control"
                        value={newGoal.targetAmount || ''}
                        onChange={(e) => setNewGoal({...newGoal, targetAmount: Number(e.target.value)})}
                        placeholder="e.g., 5000000"
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Target Date</label>
                      <input 
                        type="date"
                        className="form-control"
                        value={newGoal.targetDate || ''}
                        onChange={(e) => setNewGoal({...newGoal, targetDate: e.target.value})}
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Monthly Contribution (₹)</label>
                      <input 
                        type="number"
                        className="form-control"
                        value={newGoal.monthlyContribution || ''}
                        onChange={(e) => setNewGoal({...newGoal, monthlyContribution: Number(e.target.value)})}
                        placeholder="e.g., 10000"
                      />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Risk Profile</label>
                      <select 
                        className="form-select"
                        value={newGoal.riskProfile}
                        onChange={(e) => setNewGoal({...newGoal, riskProfile: e.target.value as Goal['riskProfile']})}
                      >
                        <option value="conservative">Conservative</option>
                        <option value="moderate">Moderate</option>
                        <option value="aggressive">Aggressive</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button 
                    className="btn btn-secondary"
                    onClick={() => setShowCreateGoal(false)}
                  >
                    Cancel
                  </button>
                  <button 
                    className="btn btn-primary"
                    onClick={handleCreateGoal}
                  >
                    Create Goal
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Goal Details Modal */}
        {selectedGoal && (
          <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-xl">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">
                    {getGoalIcon(selectedGoal.type)} {selectedGoal.name}
                  </h5>
                  <button 
                    className="btn-close"
                    onClick={() => setSelectedGoal(null)}
                  ></button>
                </div>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-8">
                      <h6>Goal Progress</h6>
                      <div className="progress mb-3" style={{ height: '20px' }}>
                        <div 
                          className="progress-bar bg-success" 
                          style={{ width: `${calculateProgress(selectedGoal)}%` }}
                        >
                          {calculateProgress(selectedGoal).toFixed(1)}%
                        </div>
                      </div>
                      
                      <div className="row mb-4">
                        <div className="col-md-4">
                          <div className="card bg-light">
                            <div className="card-body text-center">
                              <h6>Target Amount</h6>
                              <h4 className="text-primary">₹{(selectedGoal.targetAmount / 100000).toFixed(1)}L</h4>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="card bg-light">
                            <div className="card-body text-center">
                              <h6>Current Value</h6>
                              <h4 className="text-success">₹{(selectedGoal.currentAmount / 100000).toFixed(1)}L</h4>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="card bg-light">
                            <div className="card-body text-center">
                              <h6>Remaining</h6>
                              <h4 className="text-warning">₹{((selectedGoal.targetAmount - selectedGoal.currentAmount) / 100000).toFixed(1)}L</h4>
                            </div>
                          </div>
                        </div>
                      </div>

                      <h6>Recommended Funds</h6>
                      <div className="list-group mb-3">
                        {selectedGoal.recommendedFunds.map((fund, index) => (
                          <div key={index} className="list-group-item d-flex justify-content-between align-items-center">
                            <span>{fund}</span>
                            <button className="btn btn-sm btn-outline-primary">Invest</button>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="col-md-4">
                      <h6>Goal Details</h6>
                      <table className="table table-sm">
                        <tbody>
                          <tr>
                            <td>Target Date</td>
                            <td>{new Date(selectedGoal.targetDate).toLocaleDateString()}</td>
                          </tr>
                          <tr>
                            <td>Time Remaining</td>
                            <td>{calculateMonthsRemaining(selectedGoal.targetDate)} months</td>
                          </tr>
                          <tr>
                            <td>Current SIP</td>
                            <td>₹{selectedGoal.monthlyContribution.toLocaleString()}</td>
                          </tr>
                          <tr>
                            <td>Required SIP</td>
                            <td className="text-primary fw-bold">₹{getRequiredMonthlySIP(selectedGoal).toLocaleString()}</td>
                          </tr>
                          <tr>
                            <td>Risk Profile</td>
                            <td>
                              <span className={`badge ${
                                selectedGoal.riskProfile === 'conservative' ? 'bg-success' :
                                selectedGoal.riskProfile === 'moderate' ? 'bg-warning' : 'bg-danger'
                              }`}>
                                {selectedGoal.riskProfile.charAt(0).toUpperCase() + selectedGoal.riskProfile.slice(1)}
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                      
                      <div className="d-grid gap-2">
                        <button className="btn btn-primary">Increase SIP</button>
                        <button className="btn btn-outline-primary">One-time Investment</button>
                        <button className="btn btn-outline-secondary">Edit Goal</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GoalBasedInvestingPage;