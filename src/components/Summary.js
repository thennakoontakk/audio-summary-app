import React from 'react';
import './Summary.css';

const Summary = ({ data }) => {
  if (!data) return null;
  
  const { title, duration, mainPoints, transcript } = data;
  
  return (
    <div className="summary-container">
      <div className="summary-header">
        <h2 className="summary-title">{title}</h2>
        <div className="summary-meta">
          <div className="summary-duration">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
              <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>{duration}</span>
          </div>
        </div>
      </div>
      
      <div className="summary-content">
        <div className="summary-section">
          <h3 className="section-title">Key Points</h3>
          <ul className="main-points-list">
            {mainPoints.map((point, index) => (
              <li key={index} className="main-point-item">
                <div className="point-marker">{index + 1}</div>
                <div className="point-content">{point}</div>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="summary-section">
          <h3 className="section-title">Transcript</h3>
          <div className="transcript-container">
            <p className="transcript-text">{transcript}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summary;