import React, { useState, useEffect } from 'react';

interface FinancialData {
    totalIncome: number;
    totalExpenses: number;
    totalSavings: number;
    totalInvestments: number;
    totalDebt: number;
    emergencyFund: number;
    monthlyExpenses: ExpenseCategory[];
    savingsRate: number;
    debtToIncomeRatio: number;
    financialHealthScore: number;
}

interface ExpenseCategory {
    category: string;
    amount: number;
    percentage: number;
    color: string;
    budget: number;
    variance: number;
}

interface FinancialGoal {
    id: string;
    name: string;
    targetAmount: number;
    currentAmount: number;
    targetDate: string;
    monthlyContribution: number;
    priority: 'high' | 'medium' | 'low';
    status: 'on_track' | 'behind' | 'ahead';
}

interface BudgetAlert {
    id: string;
    category: string;
    message: string;
    type: 'warning' | 'danger' | 'info';
    amount: number;
}

const PersonalFinanceDashboard: React.FC = () => {
    const [financialData, setFinancialData] = useState<FinancialData | null>(null);
    const [financialGoals, setFinancialGoals] = useState<FinancialGoal[]>([]);
    const [budgetAlerts, setBudgetAlerts] = useState<BudgetAlert[]>([]);
    const [activeTab, setActiveTab] = useState<'overview' | 'budget' | 'goals' | 'insights'>('overview');

    useEffect(() => {
        // Load demo financial data
        const demoFinancialData: FinancialData = {
            totalIncome: 120000,
            totalExpenses: 85000,
            totalSavings: 35000,
            totalInvestments: 850000,
            totalDebt: 250000,
            emergencyFund: 150000,
            monthlyExpenses: [
                { category: 'Housing', amount: 35000, percentage: 41.2, color: '#00d4aa', budget: 40000, variance: -5000 },
                { category: 'Food & Dining', amount: 15000, percentage: 17.6, color: '#51cf66', budget: 12000, variance: 3000 },
                { category: 'Transportation', amount: 8000, percentage: 9.4, color: '#ffd43b', budget: 8000, variance: 0 },
                { category: 'Utilities', amount: 6000, percentage: 7.1, color: '#339af0', budget: 6000, variance: 0 },
                { category: 'Healthcare', amount: 5000, percentage: 5.9, color: '#ff6b6b', budget: 4000, variance: 1000 },
                { category: 'Entertainment', amount: 8000, percentage: 9.4, color: '#9775fa', budget: 6000, variance: 2000 },
                { category: 'Shopping', amount: 5000, percentage: 5.9, color: '#ffa8a8', budget: 4000, variance: 1000 },
                { category: 'Others', amount: 3000, percentage: 3.5, color: '#c9c9c9', budget: 5000, variance: -2000 }
            ],
            savingsRate: 29.2,
            debtToIncomeRatio: 20.8,
            financialHealthScore: 78
        };

        const demoGoals: FinancialGoal[] = [
            {
                id: '1',
                name: 'Emergency Fund',
                targetAmount: 300000,
                currentAmount: 150000,
                targetDate: '2024-12-31',
                monthlyContribution: 15000,
                priority: 'high',
                status: 'on_track'
            },
            {
                id: '2',
                name: 'Home Down Payment',
                targetAmount: 2000000,
                currentAmount: 450000,
                targetDate: '2026-06-30',
                monthlyContribution: 25000,
                priority: 'high',
                status: 'behind'
            },
            {
                id: '3',
                name: 'Vacation Fund',
                targetAmount: 200000,
                currentAmount: 85000,
                targetDate: '2024-10-31',
                monthlyContribution: 8000,
                priority: 'medium',
                status: 'ahead'
            },
            {
                id: '4',
                name: 'Child Education',
                targetAmount: 5000000,
                currentAmount: 650000,
                targetDate: '2035-06-30',
                monthlyContribution: 12000,
                priority: 'high',
                status: 'on_track'
            }
        ];

        const demoAlerts: BudgetAlert[] = [
            {
                id: '1',
                category: 'Food & Dining',
                message: 'You\'ve exceeded your food budget by ₹3,000 this month',
                type: 'warning',
                amount: 3000
            },
            {
                id: '2',
                category: 'Entertainment',
                message: 'Entertainment spending is 33% over budget',
                type: 'danger',
                amount: 2000
            },
            {
                id: '3',
                category: 'Emergency Fund',
                message: 'Great job! You\'re on track to reach your emergency fund goal',
                type: 'info',
                amount: 0
            }
        ];

        setFinancialData(demoFinancialData);
        setFinancialGoals(demoGoals);
        setBudgetAlerts(demoAlerts);
    }, []);

    const getHealthScoreColor = (score: number) => {
        if (score >= 80) return 'text-success';
        if (score >= 60) return 'text-warning';
        return 'text-danger';
    };

    const getGoalStatusBadge = (status: string) => {
        const badges = {
            on_track: 'bg-success',
            behind: 'bg-warning',
            ahead: 'bg-info'
        };
        return badges[status as keyof typeof badges] || 'bg-secondary';
    };

    const getAlertBadge = (type: string) => {
        const badges = {
            warning: 'bg-warning',
            danger: 'bg-danger',
            info: 'bg-info'
        };
        return badges[type as keyof typeof badges] || 'bg-secondary';
    };

    const calculateGoalProgress = (goal: FinancialGoal) => {
        return Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
    };

    const renderOverview = () => (
        <div className="row">
            {/* Financial Health Score */}
            <div className="col-md-4 mb-4">
                <div className="card">
                    <div className="card-body text-center">
                        <h6>Financial Health Score</h6>
                        <div className={`display-4 fw-bold ${getHealthScoreColor(financialData?.financialHealthScore || 0)}`}>
                            {financialData?.financialHealthScore}/100
                        </div>
                        <div className="progress mt-3">
                            <div
                                className={`progress-bar ${(financialData?.financialHealthScore || 0) >= 80 ? 'bg-success' :
                                    (financialData?.financialHealthScore || 0) >= 60 ? 'bg-warning' : 'bg-danger'
                                    }`}
                                style={{ width: `${financialData?.financialHealthScore}%` }}
                            ></div>
                        </div>
                        <small className="text-muted mt-2 d-block">
                            {(financialData?.financialHealthScore || 0) >= 80 ? 'Excellent' :
                                (financialData?.financialHealthScore || 0) >= 60 ? 'Good' : 'Needs Improvement'}
                        </small>
                    </div>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="col-md-8 mb-4">
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <div className="card bg-success text-white">
                            <div className="card-body">
                                <h6>Monthly Income</h6>
                                <h4>₹{(financialData?.totalIncome || 0).toLocaleString()}</h4>
                                <small>+5.2% from last month</small>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 mb-3">
                        <div className="card bg-danger text-white">
                            <div className="card-body">
                                <h6>Monthly Expenses</h6>
                                <h4>₹{(financialData?.totalExpenses || 0).toLocaleString()}</h4>
                                <small>+2.1% from last month</small>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 mb-3">
                        <div className="card bg-primary text-white">
                            <div className="card-body">
                                <h6>Monthly Savings</h6>
                                <h4>₹{(financialData?.totalSavings || 0).toLocaleString()}</h4>
                                <small>{financialData?.savingsRate.toFixed(1)}% savings rate</small>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 mb-3">
                        <div className="card bg-info text-white">
                            <div className="card-body">
                                <h6>Total Investments</h6>
                                <h4>₹{((financialData?.totalInvestments || 0) / 100000).toFixed(1)}L</h4>
                                <small>+12.5% portfolio growth</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Emergency Fund Status */}
            <div className="col-md-6 mb-4">
                <div className="card">
                    <div className="card-header">
                        <h6>Emergency Fund Status</h6>
                    </div>
                    <div className="card-body">
                        <div className="d-flex justify-content-between mb-2">
                            <span>Current Emergency Fund</span>
                            <span className="fw-bold">₹{((financialData?.emergencyFund || 0) / 100000).toFixed(1)}L</span>
                        </div>
                        <div className="d-flex justify-content-between mb-2">
                            <span>Recommended (6 months expenses)</span>
                            <span className="fw-bold">₹{(((financialData?.totalExpenses || 0) * 6) / 100000).toFixed(1)}L</span>
                        </div>
                        <div className="progress mb-2">
                            <div
                                className="progress-bar bg-warning"
                                style={{
                                    width: `${Math.min(((financialData?.emergencyFund || 0) / ((financialData?.totalExpenses || 1) * 6)) * 100, 100)}%`
                                }}
                            ></div>
                        </div>
                        <small className="text-muted">
                            {Math.round((financialData?.emergencyFund || 0) / (financialData?.totalExpenses || 1))} months of expenses covered
                        </small>
                    </div>
                </div>
            </div>

            {/* Debt Overview */}
            <div className="col-md-6 mb-4">
                <div className="card">
                    <div className="card-header">
                        <h6>Debt Overview</h6>
                    </div>
                    <div className="card-body">
                        <div className="d-flex justify-content-between mb-2">
                            <span>Total Debt</span>
                            <span className="fw-bold text-danger">₹{((financialData?.totalDebt || 0) / 100000).toFixed(1)}L</span>
                        </div>
                        <div className="d-flex justify-content-between mb-2">
                            <span>Debt-to-Income Ratio</span>
                            <span className="fw-bold">{financialData?.debtToIncomeRatio.toFixed(1)}%</span>
                        </div>
                        <div className="progress mb-2">
                            <div
                                className={`progress-bar ${(financialData?.debtToIncomeRatio || 0) <= 20 ? 'bg-success' :
                                    (financialData?.debtToIncomeRatio || 0) <= 40 ? 'bg-warning' : 'bg-danger'
                                    }`}
                                style={{ width: `${Math.min(financialData?.debtToIncomeRatio || 0, 100)}%` }}
                            ></div>
                        </div>
                        <small className="text-muted">
                            {(financialData?.debtToIncomeRatio || 0) <= 20 ? 'Healthy debt level' :
                                (financialData?.debtToIncomeRatio || 0) <= 40 ? 'Manageable debt' : 'High debt - consider reduction'}
                        </small>
                    </div>
                </div>
            </div>

            {/* Budget Alerts */}
            <div className="col-12">
                <div className="card">
                    <div className="card-header">
                        <h6>Budget Alerts & Notifications</h6>
                    </div>
                    <div className="card-body">
                        {budgetAlerts.map(alert => (
                            <div key={alert.id} className={`alert alert-${alert.type === 'warning' ? 'warning' : alert.type === 'danger' ? 'danger' : 'info'} d-flex align-items-center`}>
                                <i className={`fas ${alert.type === 'warning' ? 'fa-exclamation-triangle' :
                                    alert.type === 'danger' ? 'fa-exclamation-circle' : 'fa-info-circle'
                                    } me-3`}></i>
                                <div className="flex-grow-1">
                                    <strong>{alert.category}</strong>
                                    <div>{alert.message}</div>
                                </div>
                                {alert.amount > 0 && (
                                    <div className="fw-bold">₹{alert.amount.toLocaleString()}</div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );

    const renderBudget = () => (
        <div className="row">
            <div className="col-md-8">
                <div className="card">
                    <div className="card-header">
                        <h6>Monthly Budget vs Actual Spending</h6>
                    </div>
                    <div className="card-body">
                        {financialData?.monthlyExpenses.map((expense, index) => (
                            <div key={index} className="mb-4">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <div className="d-flex align-items-center">
                                        <div
                                            className="me-2"
                                            style={{
                                                width: '12px',
                                                height: '12px',
                                                backgroundColor: expense.color,
                                                borderRadius: '50%'
                                            }}
                                        ></div>
                                        <span className="fw-bold">{expense.category}</span>
                                    </div>
                                    <div className="text-end">
                                        <div className="fw-bold">₹{expense.amount.toLocaleString()}</div>
                                        <small className="text-muted">Budget: ₹{expense.budget.toLocaleString()}</small>
                                    </div>
                                </div>
                                <div className="progress mb-1">
                                    <div
                                        className={`progress-bar ${expense.variance > 0 ? 'bg-danger' : 'bg-success'}`}
                                        style={{ width: `${Math.min((expense.amount / expense.budget) * 100, 100)}%` }}
                                    ></div>
                                </div>
                                <div className="d-flex justify-content-between">
                                    <small className="text-muted">{expense.percentage.toFixed(1)}% of total expenses</small>
                                    <small className={expense.variance > 0 ? 'text-danger' : 'text-success'}>
                                        {expense.variance > 0 ? '+' : ''}₹{expense.variance.toLocaleString()} vs budget
                                    </small>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="col-md-4">
                <div className="card">
                    <div className="card-header">
                        <h6>Expense Distribution</h6>
                    </div>
                    <div className="card-body">
                        <div className="expense-chart" style={{ height: '300px' }}>
                            {/* Pie chart placeholder */}
                            <div className="d-flex align-items-center justify-content-center h-100 chart-placeholder">
                                <div className="text-center">
                                    <div className="chart-icon-container mb-3">
                                        <i className="fas fa-chart-pie fa-3x text-primary"></i>
                                    </div>
                                    <h5 className="text-primary mb-2">Expense Distribution</h5>
                                    <p className="text-muted mb-1">Interactive pie chart showing expense breakdown</p>
                                    <small className="text-primary">Chart renders with live data</small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderGoals = () => (
        <div className="row">
            {financialGoals.map(goal => (
                <div key={goal.id} className="col-md-6 mb-4">
                    <div className="card">
                        <div className="card-header d-flex justify-content-between align-items-center">
                            <h6 className="mb-0">{goal.name}</h6>
                            <div className="d-flex gap-2">
                                <span className={`badge ${goal.priority === 'high' ? 'bg-danger' :
                                    goal.priority === 'medium' ? 'bg-warning' : 'bg-info'
                                    }`}>
                                    {goal.priority.toUpperCase()}
                                </span>
                                <span className={`badge ${getGoalStatusBadge(goal.status)}`}>
                                    {goal.status.replace('_', ' ').toUpperCase()}
                                </span>
                            </div>
                        </div>
                        <div className="card-body">
                            <div className="d-flex justify-content-between mb-2">
                                <span>Progress</span>
                                <span className="fw-bold">{calculateGoalProgress(goal).toFixed(1)}%</span>
                            </div>
                            <div className="progress mb-3">
                                <div
                                    className="progress-bar bg-primary"
                                    style={{ width: `${calculateGoalProgress(goal)}%` }}
                                ></div>
                            </div>
                            <div className="row text-center mb-3">
                                <div className="col-4">
                                    <div className="fw-bold text-success">₹{(goal.currentAmount / 100000).toFixed(1)}L</div>
                                    <small className="text-muted">Current</small>
                                </div>
                                <div className="col-4">
                                    <div className="fw-bold text-primary">₹{(goal.targetAmount / 100000).toFixed(1)}L</div>
                                    <small className="text-muted">Target</small>
                                </div>
                                <div className="col-4">
                                    <div className="fw-bold text-info">₹{goal.monthlyContribution.toLocaleString()}</div>
                                    <small className="text-muted">Monthly</small>
                                </div>
                            </div>
                            <div className="d-flex justify-content-between">
                                <small className="text-muted">Target Date: {new Date(goal.targetDate).toLocaleDateString()}</small>
                                <small className="text-muted">
                                    {Math.ceil((new Date(goal.targetDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24 * 30))} months left
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );

    const renderInsights = () => (
        <div className="row">
            <div className="col-12">
                <div className="card">
                    <div className="card-header">
                        <h6>💡 Personal Finance Insights</h6>
                    </div>
                    <div className="card-body">
                        <div className="row">
                            <div className="col-md-4">
                                <div className="p-3 border rounded bg-light">
                                    <h6><i className="fas fa-piggy-bank text-success me-2"></i>Savings Optimization</h6>
                                    <p className="mb-0">
                                        Your savings rate of {financialData?.savingsRate.toFixed(1)}% is excellent!
                                        Consider increasing your emergency fund to reach 6 months of expenses.
                                    </p>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="p-3 border rounded bg-light">
                                    <h6><i className="fas fa-exclamation-triangle text-warning me-2"></i>Budget Alert</h6>
                                    <p className="mb-0">
                                        You're overspending on dining and entertainment.
                                        Consider setting stricter limits or finding cost-effective alternatives.
                                    </p>
                                </div>
                            </div>
                            <div className="col-md-4">
                                <div className="p-3 border rounded bg-light">
                                    <h6><i className="fas fa-chart-line text-info me-2"></i>Investment Opportunity</h6>
                                    <p className="mb-0">
                                        With your healthy savings rate, consider increasing your SIP investments
                                        to accelerate wealth building and goal achievement.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    if (!financialData) return <div>Loading...</div>;

    return (
        <div className="personal-finance-dashboard">
            <div className="container-fluid p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className="mb-0">💰 Personal Finance Dashboard</h2>
                    <div className="d-flex gap-2">
                        <button className="btn btn-outline-primary">
                            <i className="fas fa-plus me-2"></i>Add Transaction
                        </button>
                        <button className="btn btn-success">
                            <i className="fas fa-download me-2"></i>Export Report
                        </button>
                    </div>
                </div>

                {/* Navigation Tabs */}
                <div className="row mb-4">
                    <div className="col-12">
                        <ul className="nav nav-tabs">
                            <li className="nav-item">
                                <button
                                    className={`nav-link ${activeTab === 'overview' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('overview')}
                                >
                                    <i className="fas fa-chart-pie me-2"></i>Overview
                                </button>
                            </li>
                            <li className="nav-item">
                                <button
                                    className={`nav-link ${activeTab === 'budget' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('budget')}
                                >
                                    <i className="fas fa-wallet me-2"></i>Budget Tracking
                                </button>
                            </li>
                            <li className="nav-item">
                                <button
                                    className={`nav-link ${activeTab === 'goals' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('goals')}
                                >
                                    <i className="fas fa-bullseye me-2"></i>Financial Goals
                                </button>
                            </li>
                            <li className="nav-item">
                                <button
                                    className={`nav-link ${activeTab === 'insights' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('insights')}
                                >
                                    <i className="fas fa-lightbulb me-2"></i>Insights
                                </button>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Tab Content */}
                {activeTab === 'overview' && renderOverview()}
                {activeTab === 'budget' && renderBudget()}
                {activeTab === 'goals' && renderGoals()}
                {activeTab === 'insights' && renderInsights()}
            </div>
        </div>
    );
};

export default PersonalFinanceDashboard;