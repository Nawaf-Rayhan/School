import React, { useState } from 'react';
import { BookOpen, Sparkles, ChevronDown } from 'lucide-react';
import './css/QuizGeneratorPage.css';
import { useNavigate } from 'react-router-dom';

import biology from '../data/biology.json';
import chemistry from '../data/chemistry.json';
import physics from '../data/physics.json';
import math from '../data/math.json';
import ict from '../data/ict.json';

const subjects = [
  { value: 'math', label: 'Mathematics', icon: '📐' },
  { value: 'biology', label: 'Biology', icon: '🧬' },
  { value: 'chemistry', label: 'Chemistry', icon: '⚗️' },
  { value: 'physics', label: 'Physics', icon: '⚡' },
  { value: 'ict', label: 'ICT', icon: '💻' }
];

function getRandomQuestions(data, quantity) {
  const shuffled = [...data].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, quantity);
}

const QuizGeneratorPage = () => {
  const [form, setForm] = useState({ grade: '', subject: '', quantity: 5 });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const dataMap = {
        biology,
        chemistry,
        physics,
        math,
        ict
      };

      const subjectData = dataMap[form.subject];
      if (!subjectData) throw new Error('Invalid subject selected');

      const questions = getRandomQuestions(subjectData, Number(form.quantity));

      navigate('/quiz', { state: { quiz: { questions }, form } });
    } catch (err) {
      setError('Failed to generate quiz. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <br /><br /><br />
    <div className="quiz-container">
      <div className="quiz-headeru">
        <div className="quiz-icon">
          <BookOpen size={32} />
        </div>
        <h1 className="quiz-title">Create Your Quiz</h1>
        <p className="quiz-subtitle">Generate personalized quizzes or upload your own questions</p>
      </div>
      <br /><br />

      <div className="quiz-card">
        <form onSubmit={handleSubmit} className="quiz-form">
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="grade" className="form-label">Grade Level</label>
              <div className="select-wrapper">
                <select
                  id="grade"
                  name="grade"
                  value={form.grade}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="">Select grade</option>
                  <option value="6">Grade 6</option>
                  <option value="7">Grade 7</option>
                  <option value="8">Grade 8</option>
                  <option value="9">Grade 9</option>
                  <option value="10">Grade 10</option>
                </select>
                <ChevronDown className="select-icon" size={20} />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject" className="form-label">Subject</label>
              <div className="select-wrapper">
                <select
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="">Choose a subject</option>
                  {subjects.map(s => (
                    <option key={s.value} value={s.value}>
                      {s.icon} {s.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="select-icon" size={20} />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="quantity" className="form-label">Questions</label>
              <input
                id="quantity"
                name="quantity"
                type="number"
                min="1"
                max="50"
                placeholder="5"
                value={form.quantity}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>
          </div>

          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              {error}
            </div>
          )}

          <br /><br />
          <button
            type="submit"
            disabled={loading}
            className={`generate-button ${loading ? 'loading' : ''}`}
          >
            <Sparkles size={20} />
            <span>{loading ? 'Generating Quiz...' : 'Generate Quiz'}</span>
            {loading && <div className="spinner"></div>}
          </button>
        </form>
      </div>
      <br /><br />
    </div>
    </>
  );
};

export default QuizGeneratorPage;
