"use client";
import React from 'react';

const ProgressBar = ({ raised, goal, showText = true }) => {
  const percentage = Math.min(Math.round((raised / goal) * 100), 100);

  return (
    <div className="progress-wrapper">
      <div className="progress-bar-container">
        <div 
          className="progress-bar-fill" 
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showText && (
        <div className="progress-stats">
          <div className="stat">
            <span className="label">Raised</span>
            <span className="value">₹{raised.toLocaleString()}</span>
          </div>
          <div className="stat text-right">
            <span className="label">Goal</span>
            <span className="value">₹{goal.toLocaleString()}</span>
          </div>
        </div>
      )}
      <style jsx>{`
        .progress-wrapper {
          width: 100%;
          margin: 1.5rem 0;
        }

        .progress-bar-container {
          height: 8px;
          background: var(--slate-100);
          border-radius: 20px;
          overflow: hidden;
          margin-bottom: 0.75rem;
          box-shadow: inset 0 1px 2px rgba(0,0,0,0.05);
        }

        .progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--primary), var(--secondary));
          border-radius: 20px;
          transition: width 1.5s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 0 12px rgba(13, 148, 136, 0.2);
        }

        .progress-stats {
          display: flex;
          justify-content: space-between;
          font-family: var(--font-inter);
        }

        .stat {
          display: flex;
          flex-direction: column;
        }

        .label {
          color: var(--slate-400);
          font-weight: 700;
          font-size: 0.65rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 2px;
        }

        .value {
          font-weight: 800;
          color: var(--slate-900);
          font-size: 1rem;
          font-family: var(--font-outfit);
        }

        .text-right {
          text-align: right;
        }
      `}</style>
    </div>
  );
};

export default ProgressBar;
