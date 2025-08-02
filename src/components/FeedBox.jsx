import React, { useState } from 'react';
import './feedbox.css'

const FeedbackSection = () => {
  const [feedback, setFeedback] = useState({
    name: '',
    email: '',
    rating: 5,
    message: '',
    category: 'general'
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFeedback(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFeedback({
          name: '',
          email: '',
          rating: 5,
          message: '',
          category: 'general'
        });
      }, 3000);
    }, 1500);
  };

  const handleRatingClick = (rating) => {
    setFeedback(prev => ({ ...prev, rating }));
  };

  if (isSubmitted) {
    return (
      <section className="feedback-section">
        <div className="feedback-container">
          <div className="success-message">
            <div className="success-icon">✨</div>
            <h3>Thank You!</h3>
            <p>Your feedback has been submitted successfully. We appreciate your input!</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="feedback-section">
      <div className="feedback-container">
        <div className="feedback-header">
          <div className="feedback-icon">💬</div>
          <h2>Share Your Feedback</h2>
          <p>Help us improve QuizBot by sharing your thoughts and suggestions</p>
        </div>

        <form className="feedback-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="input-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={feedback.name}
                onChange={handleInputChange}
                placeholder="Your full name"
                required
              />
            </div>
            
            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={feedback.email}
                onChange={handleInputChange}
                placeholder="your@email.com"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="input-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                name="category"
                value={feedback.category}
                onChange={handleInputChange}
              >
                <option value="general">General Feedback</option>
                <option value="quiz">Quiz Experience</option>
                <option value="ui">User Interface</option>
                <option value="feature">Feature Request</option>
                <option value="bug">Bug Report</option>
              </select>
            </div>

            <div className="input-group">
              <label>Rating</label>
              <div className="rating-container">
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    className={`star ${star <= feedback.rating ? 'active' : ''}`}
                    onClick={() => handleRatingClick(star)}
                  >
                    ⭐
                  </button>
                ))}
                <span className="rating-text">({feedback.rating}/5)</span>
              </div>
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              value={feedback.message}
              onChange={handleInputChange}
              placeholder="Tell us about your experience, suggestions, or any issues you've encountered..."
              rows="4"
              required
            />
          </div>

          <button type="submit" className="submit-btn" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <div className="spinner"></div>
                Submitting...
              </>
            ) : (
              <>
                <span>Submit Feedback</span>
                <span className="submit-arrow">→</span>
              </>
            )}
          </button>
        </form>

        <div className="feedback-stats">
          <div className="stat-item">
            <span className="stat-number">2.5K+</span>
            <span className="stat-label">Feedback Received</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">4.8</span>
            <span className="stat-label">Average Rating</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">98%</span>
            <span className="stat-label">Issues Resolved</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeedbackSection;