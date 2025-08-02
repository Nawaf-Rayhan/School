// ConfettiEffect.js - Create this as a separate file
import React, { useState, useEffect } from 'react';
import './Confetti.css'; // Import your CSS for confetti styles

const ConfettiEffect = ({ isActive, duration = 5000 }) => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    if (isActive) {
      // Create confetti particles
      const colors = [
        '#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', 
        '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd', 
        '#00d2d3', '#ff9f43', '#a29bfe', '#fd79a8'
      ];
      
      const newParticles = [];

      // Generate 150 confetti pieces
      for (let i = 0; i < 150; i++) {
        newParticles.push({
          id: i,
          left: Math.random() * 100 + '%',
          backgroundColor: colors[Math.floor(Math.random() * colors.length)],
          animationDelay: Math.random() * 3 + 's',
          animationDuration: (Math.random() * 2 + 2) + 's',
          transform: `rotate(${Math.random() * 360}deg)`,
          borderRadius: Math.random() > 0.5 ? '50%' : '0%',
          width: Math.random() * 8 + 6 + 'px',
          height: Math.random() * 8 + 6 + 'px',
        });
      }

      setParticles(newParticles);

      // Clear confetti after specified duration
      const timer = setTimeout(() => {
        setParticles([]);
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [isActive, duration]);

  if (!isActive || particles.length === 0) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 1000,
      overflow: 'hidden'
    }}>
      {particles.map(particle => (
        <div
          key={particle.id}
          style={{
            position: 'absolute',
            ...particle,
            animation: `confetti-fall ${particle.animationDuration} linear infinite`,
            animationDelay: particle.animationDelay
          }}
        />
      ))}
      
      <style jsx>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default ConfettiEffect;                 