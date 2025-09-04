import React from 'react';
import './ProcessingAnimation.css';

const ProcessingAnimation = () => {
  return (
    <div className="processing-container">
      <div className="processing-content">
        <div className="processing-animation">
          <div className="wave"></div>
          <div className="wave"></div>
          <div className="wave"></div>
          <div className="wave"></div>
          <div className="wave"></div>
        </div>
        <h3 className="processing-title">Processing Audio</h3>
        <p className="processing-text">Analyzing your audio file and generating a summary...</p>
      </div>
    </div>
  );
};

export default ProcessingAnimation;