
import React, { useState } from 'react';

interface Goal {
  id: number;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
}

const initialGoals: Goal[] = [
  {
    id: 1,
    name: 'Buy a House',
    targetAmount: 500000,
    currentAmount: 125000,
    targetDate: '2030-12-31',
  },
  {
    id: 2,
    name: 'Retirement Fund',
    targetAmount: 1000000,
    currentAmount: 300000,
    targetDate: '2040-12-31',
  },
  {
    id: 3,
    name: 'New Car',
    targetAmount: 50000,
    currentAmount: 45000,
    targetDate: '2026-12-31',
  },
];

const GoalsPage = () => {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [showModal, setShowModal] = useState(false);
  const [newGoal, setNewGoal] = useState({ name: '', targetAmount: '', targetDate: '' });

  const handleCreateGoal = () => {
    if (newGoal.name && newGoal.targetAmount && newGoal.targetDate) {
      const newId = goals.length > 0 ? Math.max(...goals.map(g => g.id)) + 1 : 1;
      setGoals([...goals, { ...newGoal, id: newId, currentAmount: 0, targetAmount: parseFloat(newGoal.targetAmount) }]);
      setShowModal(false);
      setNewGoal({ name: '', targetAmount: '', targetDate: '' });
    }
  };

  return (
    <>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">Your Financial Goals</h1>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          Create New Goal
        </button>
      </div>

      <div className="row">
        {goals.map((goal) => {
          const progress = (goal.currentAmount / goal.targetAmount) * 100;
          return (
            <div key={goal.id} className="col-md-6 col-lg-4 mb-4">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">{goal.name}</h5>
                  <p className="card-text">
                    ${goal.currentAmount.toLocaleString()} / ${goal.targetAmount.toLocaleString()}
                  </p>
                  <div className="progress">
                    <div
                      className="progress-bar"
                      role="progressbar"
                      style={{ width: `${progress}%` }}
                      aria-valuenow={progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      {Math.round(progress)}%
                    </div>
                  </div>
                  <p className="card-text mt-2">
                    <small className="text-muted">Target Date: {goal.targetDate}</small>
                  </p>
                  <button className="btn btn-sm btn-outline-primary mt-2">Contribute</button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Goal Modal */}
      <div className={`modal ${showModal ? 'd-block' : ''}`} tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Create a New Goal</h5>
              <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label htmlFor="goalName" className="form-label">Goal Name</label>
                <input type="text" className="form-control" id="goalName" value={newGoal.name} onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })} />
              </div>
              <div className="mb-3">
                <label htmlFor="targetAmount" className="form-label">Target Amount</label>
                <input type="number" className="form-control" id="targetAmount" value={newGoal.targetAmount} onChange={(e) => setNewGoal({ ...newGoal, targetAmount: e.target.value })} />
              </div>
              <div className="mb-3">
                <label htmlFor="targetDate" className="form-label">Target Date</label>
                <input type="date" className="form-control" id="targetDate" value={newGoal.targetDate} onChange={(e) => setNewGoal({ ...newGoal, targetDate: e.target.value })} />
              </div>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Close</button>
              <button type="button" className="btn btn-primary" onClick={handleCreateGoal}>Create Goal</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default GoalsPage;
