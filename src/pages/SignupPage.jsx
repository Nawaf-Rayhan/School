import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './css/SignUp.css';

const SignupPage = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', grade: '' });
  const [error, setError] = useState('');
  const [passwordStrength, setPasswordStrength] = useState('');
  const navigate = useNavigate();

  const checkPasswordStrength = (password) => {
    if (password.length === 0) return '';
    if (password.length < 6) return 'weak';
    if (password.length < 10) return 'medium';
    return 'strong';
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    if (name === 'password') {
      setPasswordStrength(checkPasswordStrength(value));
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    try {
      await axios.post('/api/signup', form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Signup failed');
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <div className="signup-header">
          <h2 className="signup-title">Create Account</h2>
          <p className="signup-subtitle">Join us and start your learning journey</p>
        </div>
        
        <form onSubmit={handleSubmit} className="signup-form">
          <div className="form-group">
            <label className="form-label">Full Name</label>
            <span className="input-icon">👤</span>
            <input
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={form.name}
              onChange={handleChange}
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <span className="input-icon">📧</span>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <span className="input-icon">🔒</span>
            <input
              name="password"
              type="password"
              placeholder="Create a strong password"
              value={form.password}
              onChange={handleChange}
              required
              className="form-input"
            />
            {passwordStrength && (
              <div className="password-strength">
                <div className={`strength-meter strength-${passwordStrength}`}></div>
              </div>
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Grade Level</label>
            <span className="input-icon">📚</span>
            <input
              name="grade"
              type="number"
              placeholder="Enter your grade (e.g. 10)"
              value={form.grade}
              onChange={handleChange}
              required
              min="1"
              max="12"
              className="form-input"
            />
          </div>

          <button type="submit" className="signup-button">
            Create Account
          </button>

          {error && <div className="signup-error">{error}</div>}
        </form>

        <div className="signup-footer">
          Already have an account?
          <Link to="/login" className="signup-link">Login here</Link>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
