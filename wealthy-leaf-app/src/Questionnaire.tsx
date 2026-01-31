
import React, { useState } from 'react';
import { RiskProfile } from './AiAdvisorPage';

interface QuestionnaireProps {
  onComplete: (profile: RiskProfile) => void;
}

const questions = [
  {
    question: 'What is your age group?',
    answers: [
      { text: 'Under 30', score: 3 },
      { text: '30-50', score: 2 },
      { text: 'Over 50', score: 1 },
    ],
  },
  {
    question: 'What is your primary investment goal?',
    answers: [
      { text: 'Wealth Creation', score: 3 },
      { text: 'Regular Income', score: 2 },
      { text: 'Tax Saving', score: 1 },
    ],
  },
  {
    question: 'How long do you plan to stay invested?',
    answers: [
      { text: 'More than 5 years', score: 3 },
      { text: '3-5 years', score: 2 },
      { text: 'Less than 3 years', score: 1 },
    ],
  },
  {
    question: 'How would you react to a 20% drop in your portfolio value?',
    answers: [
      { text: 'Invest more', score: 3 },
      { text: 'Hold and wait', score: 2 },
      { text: 'Sell some investments', score: 1 },
    ],
  },
];

const Questionnaire = ({ onComplete }: QuestionnaireProps) => {
  const [answers, setAnswers] = useState<number[]>([]);

  const handleAnswer = (score: number, index: number) => {
    const newAnswers = [...answers];
    newAnswers[index] = score;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    const totalScore = answers.reduce((acc, score) => acc + score, 0);
    let profile: RiskProfile = 'Conservative';
    if (totalScore >= 9) {
      profile = 'Aggressive';
    } else if (totalScore >= 6) {
      profile = 'Moderate';
    }
    onComplete(profile);
  };

  return (
    <div>
      {questions.map((q, index) => (
        <div key={index} className="mb-4">
          <h5>{q.question}</h5>
          {q.answers.map((a, i) => (
            <div key={i} className="form-check">
              <input
                className="form-check-input"
                type="radio"
                name={`question-${index}`}
                id={`question-${index}-answer-${i}`}
                onChange={() => handleAnswer(a.score, index)}
              />
              <label className="form-check-label" htmlFor={`question-${index}-answer-${i}`}>
                {a.text}
              </label>
            </div>
          ))}
        </div>
      ))}
      <button
        className="btn btn-primary"
        onClick={handleSubmit}
        disabled={answers.length < questions.length}
      >
        Get Recommendation
      </button>
    </div>
  );
};

export default Questionnaire;
