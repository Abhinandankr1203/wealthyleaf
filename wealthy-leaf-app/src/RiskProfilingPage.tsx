import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface Question {
  id: number;
  question: string;
  options: {
    value: number;
    text: string;
  }[];
}

const RiskProfilingPage: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: number]: number }>({});
  const [showResults, setShowResults] = useState(false);
  const navigate = useNavigate();

  const questions: Question[] = [
    {
      id: 1,
      question: "What is your age group?",
      options: [
        { value: 5, text: "18-25 years" },
        { value: 4, text: "26-35 years" },
        { value: 3, text: "36-45 years" },
        { value: 2, text: "46-55 years" },
        { value: 1, text: "Above 55 years" }
      ]
    },
    {
      id: 2,
      question: "What is your investment experience?",
      options: [
        { value: 1, text: "I have no idea about financial markets" },
        { value: 2, text: "I have very basic idea about investing & no experience. I understand the risks and basic investment concepts like diversification" },
        { value: 3, text: "I have a fair knowledge & experience, have invested on my own and understand the risk and return characteristics of different asset classes" },
        { value: 4, text: "I have thorough knowledge & experience with most investment avenues. I have my own investment philosophy" }
      ]
    },
    {
      id: 3,
      question: "What is your investment time horizon?",
      options: [
        { value: 1, text: "Less than 1 year" },
        { value: 2, text: "1-3 years" },
        { value: 3, text: "3-5 years" },
        { value: 4, text: "5-10 years" },
        { value: 5, text: "More than 10 years" }
      ]
    },
    {
      id: 4,
      question: "My current and future source of income are:",
      options: [
        { value: 1, text: "Very unstable" },
        { value: 2, text: "Unstable" },
        { value: 3, text: "Somewhat stable" },
        { value: 4, text: "Stable" },
        { value: 5, text: "Very Stable" }
      ]
    },
    {
      id: 5,
      question: "Choose your investment preference/Objective:",
      options: [
        { value: 1, text: "Principal protection" },
        { value: 2, text: "Can consider a loss of 4% if the expected gains are of 10%" },
        { value: 3, text: "Can consider a loss of 8% if the expected gains are of 20%" },
        { value: 4, text: "Can consider a loss of 15% if the expected gains are of 30%" },
        { value: 5, text: "Can consider a loss of 25% if the expected gains are of 50%" }
      ]
    },
    {
      id: 6,
      question: "If a few months after investing, the value of your portfolio goes down due to market decline by 20%, what would you do?",
      options: [
        { value: 1, text: "Cut losses and Sell completely. Capital preservation is primary objective" },
        { value: 2, text: "Sell partially and transfer investments to safer asset classes" },
        { value: 3, text: "You would be worried, but would give your investments a little more time" },
        { value: 4, text: "Retain fully, you are OK with volatility and accept decline in portfolio value as a part of investing" },
        { value: 5, text: "Buy more to bring down the average buying price and not bothered by notional losses" }
      ]
    },
    {
      id: 7,
      question: "Volatile investments usually provide higher returns and tax efficiency. What is your desired balance?",
      options: [
        { value: 1, text: "Preferably guaranteed returns, before tax efficiency" },
        { value: 2, text: "Stable returns, minimal tax efficiency" },
        { value: 3, text: "Some variability in returns, some tax efficiency" },
        { value: 4, text: "Moderate variability in returns, reasonable tax efficiency" },
        { value: 5, text: "Unstable but potentially higher returns, maximising tax efficiency" }
      ]
    },
    {
      id: 8,
      question: "How familiar are you with financial markets?",
      options: [
        { value: 1, text: "I have no idea about financial markets" },
        { value: 2, text: "I have very basic idea about investing & no experience. I understand the risks and basic investment concepts like diversification" },
        { value: 3, text: "I have a fair knowledge & experience, have invested on my own and understand the risk and return characteristics of different asset classes" },
        { value: 4, text: "I have thorough knowledge & experience with most investment avenues. I have my own investment philosophy" }
      ]
    },
    {
      id: 9,
      question: "Describe your Risk Range. What level of losses and profits you would be comfortable with?",
      options: [
        { value: 1, text: "Worst Year = 1% and Best Year = 15%" },
        { value: 2, text: "Worst Year = -5% and Best Year = 20%" },
        { value: 3, text: "Worst Year = -10% and Best Year = 25%" },
        { value: 4, text: "Worst Year = -15% and Best Year = 30%" },
        { value: 5, text: "Worst Year = -18% and Best Year = 35%" },
        { value: 6, text: "Worst Year = -22% and Best Year = 45%" }
      ]
    },
    {
      id: 10,
      question: "What is the current market value of your net worth (please consider all your assets & subtract from the total the sum of your debts and liabilities)?",
      options: [
        { value: 1, text: "Less than Rs.50 lakhs" },
        { value: 2, text: "Between Rs.50 lakhs - 1 Crore" },
        { value: 3, text: "Between Rs. 1 Crore - 3 Crore" },
        { value: 4, text: "Between 3 Crores - 5 Crores" },
        { value: 5, text: "More than 5 Crores" }
      ]
    }
  ];

  const handleAnswer = (value: number) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: value });
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateRiskProfile();
    }
  };

  const calculateRiskProfile = () => {
    const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0);
    const maxScore = questions.length * 5;
    const percentage = (totalScore / maxScore) * 100;
    
    // Store risk profile in localStorage
    let riskProfile = '';
    let recommendedAllocation = {};
    
    if (percentage <= 35) {
      riskProfile = 'Conservative';
      recommendedAllocation = {
        'Liquid Funds': 30,
        'Debt Funds': 50,
        'Hybrid Funds': 15,
        'Equity Funds': 5
      };
    } else if (percentage <= 65) {
      riskProfile = 'Moderate';
      recommendedAllocation = {
        'Liquid Funds': 10,
        'Debt Funds': 30,
        'Hybrid Funds': 25,
        'Large Cap Funds': 25,
        'Mid Cap Funds': 10
      };
    } else {
      riskProfile = 'Aggressive';
      recommendedAllocation = {
        'Large Cap Funds': 30,
        'Mid Cap Funds': 25,
        'Small Cap Funds': 20,
        'Flexi Cap Funds': 15,
        'Debt Funds': 10
      };
    }

    localStorage.setItem('riskProfile', JSON.stringify({
      profile: riskProfile,
      score: totalScore,
      percentage: percentage.toFixed(1),
      allocation: recommendedAllocation,
      completedAt: new Date().toISOString()
    }));

    setShowResults(true);
  };

  const getRiskProfile = () => {
    const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0);
    const maxScore = questions.length * 5;
    const percentage = (totalScore / maxScore) * 100;
    
    if (percentage <= 35) return { profile: 'Conservative', color: 'success', description: 'You prefer stable returns with minimal risk' };
    if (percentage <= 65) return { profile: 'Moderate', color: 'warning', description: 'You can tolerate moderate risk for better returns' };
    return { profile: 'Aggressive', color: 'danger', description: 'You are comfortable with high risk for potentially high returns' };
  };

  const goToPreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  if (showResults) {
    const riskData = getRiskProfile();
    const totalScore = Object.values(answers).reduce((sum, score) => sum + score, 0);
    const percentage = ((totalScore / (questions.length * 5)) * 100).toFixed(1);

    return (
      <div className="risk-profiling-page">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-8">
              <div className="enhanced-card p-5 text-center">
                <div className="mb-4">
                  <i className="fas fa-chart-pie fa-4x text-primary mb-3"></i>
                  <h2 className="mb-3">Your Risk Profile</h2>
                </div>

                <div className={`risk-profile-badge badge-${riskData.color} mb-4`}>
                  <h3 className="mb-2">{riskData.profile} Investor</h3>
                  <p className="mb-0">{riskData.description}</p>
                </div>

                <div className="row mb-4">
                  <div className="col-md-6">
                    <div className="metric-card">
                      <div className="metric-value">{totalScore}/50</div>
                      <div className="metric-label">Risk Score</div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="metric-card">
                      <div className="metric-value">{percentage}%</div>
                      <div className="metric-label">Risk Tolerance</div>
                    </div>
                  </div>
                </div>

                <div className="recommended-allocation mb-4">
                  <h4 className="mb-3">Recommended Portfolio Allocation</h4>
                  <div className="allocation-grid">
                    {Object.entries(JSON.parse(localStorage.getItem('riskProfile') || '{}').allocation || {}).map(([category, percentage]) => (
                      <div key={category} className="allocation-item">
                        <div className="allocation-bar">
                          <div 
                            className="allocation-fill" 
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <div className="allocation-label">
                          <div className="category">{category}</div>
                          <div className="percentage">{String(percentage)}%</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="action-buttons">
                  <button 
                    className="btn btn-primary-modern me-3"
                    onClick={() => navigate('/investor/fund-explorer')}
                  >
                    <i className="fas fa-search me-2"></i>
                    Explore Recommended Funds
                  </button>
                  <button 
                    className="btn btn-outline-primary"
                    onClick={() => navigate('/investor/goals')}
                  >
                    <i className="fas fa-bullseye me-2"></i>
                    Set Investment Goals
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="risk-profiling-page">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="enhanced-card p-4">
              {/* Progress Bar */}
              <div className="progress-section mb-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h4 className="mb-0">Risk Profiling Assessment</h4>
                  <span className="text-muted">
                    Question {currentQuestion + 1} of {questions.length}
                  </span>
                </div>
                <div className="progress" style={{ height: '8px' }}>
                  <div 
                    className="progress-bar bg-primary" 
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Question */}
              <div className="question-section mb-4">
                <h5 className="question-text mb-4">
                  {questions[currentQuestion].question}
                </h5>

                <div className="options-list">
                  {questions[currentQuestion].options.map((option, index) => (
                    <button
                      key={index}
                      className="option-button w-100 text-start mb-3"
                      onClick={() => handleAnswer(option.value)}
                    >
                      <div className="option-content">
                        <div className="option-radio">
                          <i className="fas fa-circle"></i>
                        </div>
                        <div className="option-text">
                          {option.text}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Navigation */}
              <div className="navigation-section d-flex justify-content-between">
                <button 
                  className="btn btn-outline-secondary"
                  onClick={goToPreviousQuestion}
                  disabled={currentQuestion === 0}
                >
                  <i className="fas fa-arrow-left me-2"></i>
                  Previous
                </button>
                <button 
                  className="btn btn-outline-primary"
                  onClick={() => navigate('/investor')}
                >
                  <i className="fas fa-times me-2"></i>
                  Skip Assessment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RiskProfilingPage;