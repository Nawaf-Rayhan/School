import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';
import FeedbackSection from '../components/FeedBox';

const HomePage = () => (
  <section className="homepage">
<div class="animated-bg">
        <div class="floating-shapes">
            <div class="shape shape-1"></div>
            <div class="shape shape-2"></div>
            <div class="shape shape-3"></div>
        </div>
    </div>

    <div class="container">
        <section class="hero">
            <h1>Welcome to QuizBot</h1>
            <p className='text-white'>A cutting-edge, AI-powered quiz platform designed for modern students. Generate personalized quizzes, compete with peers, climb the leaderboard, and track your learning journey with intelligent insights.</p>
            
            <div class="cta-buttons">
                <a href="/generate-quiz" class="btn btn-primary">🚀 Start Quiz Journey</a>
                <a href="/leaderboard" class="btn btn-secondary">🏆 View Leaderboard</a>
            </div>

            <div class="scroll-indicator"></div>
        </section>

        <section class="features" id="features">
            <div class="feature-card">
                <div class="feature-icon">🧠</div>
                <h3 className='text-white'>AI-Generated Quizzes</h3>
                <p className='text-white'>Our advanced AI creates personalized quizzes tailored to your learning style and knowledge level, ensuring optimal challenge and growth.</p>
            </div>
            
            <div class="feature-card">
                <div class="feature-icon">📊</div>
                <h3 className='text-white'>Progress Analytics</h3>
                <p className='text-white'>Track your performance with detailed analytics, identify knowledge gaps, and watch your progress unfold with beautiful visualizations.</p>
            </div>
            
            <div class="feature-card">
                <div class="feature-icon">🏆</div>
                <h3 className='text-white'>Competitive Learning</h3>
                <p className='text-white'>Climb the leaderboard, compete with friends, and earn achievements while mastering new topics in a gamified environment.</p>
            </div>
        </section>

        <section className="about" id="about">
            <div className="about-container">
                <h2>About QuizBot</h2>
                <div className="about-content">
                    <p className="about-intro text-white">
                        Welcome to QuizBot, where artificial intelligence meets education to create a 
                        revolutionary learning experience. We're not just another quiz platform – we're 
                        your personal learning companion, powered by cutting-edge AI technology.
                    </p>
                    
                    <div className="about-highlight">
                        <span className="gradient-text">Transforming Education Through Technology</span>
                    </div>
                    
                    <p className="text-white">
                        At the heart of QuizBot lies a sophisticated AI engine that understands how you learn. 
                        It adapts to your pace, recognizes your strengths, and identifies areas where you need 
                        more practice. Every quiz is uniquely crafted to match your knowledge level and learning goals, 
                        ensuring you're always in your optimal learning zone.
                    </p>

                    <div className="about-highlight">
                        <span className="gradient-text">Built for Modern Learners</span>
                    </div>

                    <p className="text-white">
                        Our platform combines React's powerful frontend capabilities with advanced machine learning 
                        algorithms to deliver a seamless learning experience. Natural Language Processing helps us 
                        understand and evaluate your responses effectively, while real-time analytics track your 
                        progress with precision.
                    </p>

                    <div className="tech-stack">
                        <span>React</span>
                        <span>Machine Learning</span>
                        <span>NLP</span>
                        <span>Real-time Analytics</span>
                    </div>

                    <div className="about-highlight">
                        <span className="gradient-text">Our Commitment</span>
                    </div>

                    <p className="text-white">
                        We believe that education should be accessible, engaging, and effective. Through our 
                        AI-powered platform, we're making this vision a reality. Whether you're studying for an 
                        exam, learning a new subject, or simply curious to expand your knowledge, QuizBot adapts 
                        to your needs and grows with you.
                    </p>

                    <div className="key-features">
                        <div className="feature-pill">🎯 Adaptive Learning</div>
                        <div className="feature-pill">⚡ Real-time Feedback</div>
                        <div className="feature-pill">📊 Progress Tracking</div>
                        <div className="feature-pill">🤝 Community Learning</div>
                    </div>
                </div>
            </div>
        </section>
      </div>

        <section class="stats" id="stats">
            <div class="stat-item">
                <span class="stat-number">50K+</span>
                <div class="stat-labels text-white">Active Students</div>
            </div>
            <div class="stat-item">
                <span class="stat-number">1M+</span>
                <div class="stat-labels text-white">Quizzes Generated</div>
            </div>
            <div class="stat-item">
                <span class="stat-number">95%</span>
                <div class="stat-labels text-white">Success Rate</div>
            </div>
            <div class="stat-item">
                <span class="stat-number">24/7</span>
                <div class="stat-labels text-white">AI Support</div>
            </div>
        </section>

        <section class="testimonial">
            <div class="testimonial-text text-white">
                "QuizBot revolutionized how I study! The AI-generated quizzes are perfectly tailored to my needs, and the competitive aspect keeps me motivated. I've improved my grades significantly!"
            </div>
            <div class="testimonial-author text-white">— Sarah Chen, Computer Science Student</div>
        </section>
        <br /><br /><br />
        <FeedbackSection/>
  </section>
);

export default HomePage;
