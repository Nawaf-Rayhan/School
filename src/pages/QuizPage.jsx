// QuizPage.js - Your main quiz component
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ConfettiEffect from '../components/Confetti'
import './css/QuizPage.css';

const QuizPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { quiz, form } = location.state || {};
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(1200); // 20 minutes in seconds
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  // Timer effect
  useEffect(() => {
    if (timeLeft > 0 && !showResults) {
      const timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0 && !showResults) {
      handleSubmit();
    }
  }, [timeLeft, showResults]);

  // Trigger confetti when results are shown
  useEffect(() => {
    if (showResults) {
      // Start confetti effect
      setShowConfetti(true);
      
      // Optional: Play celebration sound
      try {
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEcBC2A0fPTdygL');
        audio.play().catch(() => {}); // Ignore errors if audio can't play
      } catch (e) {
        // Ignore audio errors
      }
    }
  }, [showResults]);

  if (!quiz || !quiz.questions) {
    return <div className="quiz-page-error">No quiz data found.</div>;
  }

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m:${s.toString().padStart(2, '0')}s`;
  };

  const handleOptionChange = (questionId, option) => {
    setAnswers(prev => ({ ...prev, [questionId]: option }));
  };

  const handleSubmitConfirm = () => {
    setShowConfirmation(true);
  };

  const handleSubmit = async () => {
    let correct = 0;
    quiz.questions.forEach(q => {
      if (answers[q.id] === q.answer) correct++;
    });

    const resultData = {
      date: new Date().toISOString(),
      subject: form?.subject || 'Unknown',
      grade: form?.grade || 'Unknown',
      chapter: form?.chapter || 'Unknown',
      totalQuestions: quiz.questions.length,
      correctAnswers: correct,
      score: (correct / quiz.questions.length) * 100,
      timeSpent: 1200 - timeLeft,
      answers: answers
    };

    // Store results in results.json
    try {
      const response = await fetch('/api/store-result', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(resultData),
      });

      if (!response.ok) {
        throw new Error('Failed to store results');
      }
    } catch (error) {
      console.error('Error storing results:', error);
    }

    setResults(resultData);
    setShowResults(true);
    setShowConfirmation(false);
  };

  const getProgressPercentage = () => {
    return (Object.keys(answers).length / quiz.questions.length) * 100;
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#00d2d3';
    if (score >= 60) return '#feca57';
    return '#ff6b6b';
  };

  const getScoreMessage = (score) => {
    if (score >= 80) return 'Excellent! 🎉';
    if (score >= 60) return 'Good Job! 👍';
      return 'Keep Practicing! 💪';
  };

  // Results Page
  if (showResults) {
    return (
      <div className="quiz-complete">
        {/* Confetti Effect - Only shows when showConfetti is true */}
        <ConfettiEffect isActive={showConfetti} duration={5000} />
        
        <div style={{ maxWidth: '600px', width: '100%' }}>
          <div className="trophy-container">
            <div className="trophy-icon">🏆🥳</div>
            <h2 className='text-white'>Quiz Complete!</h2>
            <p style={{ 
              color: 'rgba(255,255,255,0.8)', 
              fontSize: '1.1rem', 
              marginTop: '0.5rem' 
            }}>
              Congratulations! Here are your results
            </p>
          </div>
          
          <div className="quiz-stats">
            <div className="stat-row">
              <span className="stat-label">📊 Total Questions</span>
              <span className="stat-value">{quiz.questions.length}</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">✅ Correct Answers</span>
              <span className="stat-value" style={{ color: '#00d2d3' }}>
                {results.correctAnswers}
              </span>
            </div>
            <div className="stat-row">
              <span className="stat-label">⏱️ Time Taken</span>
              <span className="stat-value">{formatTime(results.timeSpent)}</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">🎯 Final Score</span>
              <span className="stat-value" style={{ 
                color: getScoreColor(results.score),
                fontSize: '1.4rem' 
              }}>
                {results.score.toFixed(1)}%
              </span>
            </div>
            
            {/* Score Progress Bar */}
            <div style={{ marginTop: '1.5rem' }}>
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                marginBottom: '0.5rem',
                color: 'rgba(255,255,255,0.8)',
                fontSize: '0.9rem'
              }}>
                <span className='text-dark'>Performance</span>
<span style={{ color: '#000000', fontWeight: 'bold' }}>{getScoreMessage(results.score)}</span>
              </div>
              <div style={{
                width: '100%',
                height: '12px',
                background: 'rgba(255,255,255,0.1)',
                borderRadius: '25px',
                overflow: 'hidden'
              }}>
                <div style={{
                  width: `${results.score}%`,
                  height: '100%',
                  background: `linear-gradient(90deg, ${getScoreColor(results.score)}, ${getScoreColor(results.score)}aa)`,
                  borderRadius: '25px',
                  transition: 'width 1.5s ease-out',
                  boxShadow: `0 0 20px ${getScoreColor(results.score)}66`
                }}></div>
              </div>
            </div>
          </div>

          <button 
            onClick={() => navigate('/generate-quiz')} 
            className="retry-button"
          >
            🎯 Try Another Quiz
          </button>
        </div>
      </div>
    );
  }

  // Confirmation Dialog
  if (showConfirmation) {
    return (
      <div className="quiz-confirmation">
        <div className="confirmation-content">
          <div className="qa-icon"></div>
          <h2>{Object.keys(answers).length}/{quiz.questions.length} Questions Answered</h2>
          <p>Are you sure you want to submit your answers?</p>
          <div className="confirmation-buttons">
            <button 
              onClick={() => setShowConfirmation(false)} 
              className="back-button"
            >
              BACK TO EXAM
            </button>
            <button 
              onClick={handleSubmit} 
              className="submit-button"
            >
              SUBMIT ANSWERS
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main Quiz Page
  return (
    <div className="quiz-page">
      <div className="quiz-header">
        <div className="timer">
          <span className="time-left">{formatTime(timeLeft)}</span>
          
          {/* Progress Bar */}
          <div className="progress-container">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${getProgressPercentage()}%` }}
              ></div>
            </div>
          </div>
          
          <span className="questions-answered">
            {Object.keys(answers).length}/{quiz.questions.length} Questions Answered
          </span>
        </div>
      </div>

      <div className="question-container">
        {quiz.questions.map((q, index) => (
          <div key={index} className="question-card">
            <div className="question-number">{index + 1}</div>
            <h3 className="question-text">{q.question}</h3>
            <div className="options-grid">
              {q.options.map((option, i) => (
                <button
                  key={i}
                  className={`option-button ${answers[q.id] === option ? 'selected' : ''}`}
                  onClick={() => handleOptionChange(q.id, option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ))}

        <button 
          onClick={handleSubmitConfirm}
          className="finish-button"
          disabled={Object.keys(answers).length !== quiz.questions.length}
        >
          FINISH EXAM
        </button>
      </div>
    </div>
  );
};

export default QuizPage;