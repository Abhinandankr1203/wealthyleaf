
import React, { useState } from 'react';
import Questionnaire from './Questionnaire';
import RecommendedPortfolio from './RecommendedPortfolio';

export type RiskProfile = 'Conservative' | 'Moderate' | 'Aggressive' | null;

const AiAdvisorPage = () => {
  const [step, setStep] = useState('start');
  const [riskProfile, setRiskProfile] = useState<RiskProfile>(null);

  const handleQuestionnaireComplete = (profile: RiskProfile) => {
    setRiskProfile(profile);
    setStep('recommendation');
  };

  const handleStartOver = () => {
    setStep('questionnaire');
    setRiskProfile(null);
  };

  return (
    <>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">AI Financial Advisor</h1>
      </div>

      {step === 'start' && (
        <div className="text-center">
          <h2>Let's find the perfect portfolio for you</h2>
          <p className="lead">Answer a few simple questions to get a personalized investment plan.</p>
          <button className="btn btn-primary btn-lg" onClick={() => setStep('questionnaire')}>
            Get Started
          </button>
        </div>
      )}

      {step === 'questionnaire' && (
        <Questionnaire onComplete={handleQuestionnaireComplete} />
      )}

      {step === 'recommendation' && riskProfile && (
        <RecommendedPortfolio profile={riskProfile} onStartOver={handleStartOver} />
      )}
    </>
  );
};

export default AiAdvisorPage;
