import React, { useEffect, useState } from 'react';
import './Loading.css';

const Loading = () => {
  const [dots, setDots] = useState('.');
  const pieces = Array(9).fill(null); // 3x3 grid of pieces
  
  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '.' : prev + '.');
    }, 500);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-overlay">
      <div className="loading-content">
        <div className="logo-container">
          <div className="logo-pieces-container">
            {pieces.map((_, index) => (
              <div 
                key={index} 
                className="logo-piece"
                style={{
                  backgroundImage: 'url("/images/club.jpg")',
                  animationDelay: `${index * 0.15}s`
                }}
              />
            ))}
          </div>
          <img 
            src="/images/club.jpg" 
            alt="College Logo" 
            className="loading-logo-overlay" 
          />
        </div>
        <div className="loading-spinner"></div>
        <div style={{ 
          color: '#f5ededff', 
          marginTop: '20px', 
          fontSize: '1.2rem',
          fontWeight: '500',
          letterSpacing: '1px'
        }}>
          Loading{dots}
        </div>
      </div>
    </div>
  );
};

export default Loading;
