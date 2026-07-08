"use client";
import React from 'react';

const DonationForm = ({ campaignTitle }) => {
  return (
    <div id="donate" className="donation-form-card glass-card">
      <div className="redirection-content">
        <div className="icon-wrapper">
          <span className="heart-icon">❤️</span>
        </div>
        <h3>Support: {campaignTitle}</h3>
        <p className="notice-text">
          Has Hunar Sikho Foundation has merged its donation efforts with <strong>True Hope Foundation</strong> to maximize our impact.
        </p>
        <div className="highlight-box">
          <p>Please continue your donation on our secure partner platform.</p>
        </div>
        
        <a 
          href="https://truehopefoundation.in/" 
          className="btn btn-secondary btn-large redirect-btn"
          target="_blank"
          rel="noopener noreferrer"
        >
          Continue to Donate 
          <span className="arrow">→</span>
        </a>
        
        <p className="trust-note">
          🔒 You are being redirected to a secure payment partner.
        </p>
      </div>

      <style jsx>{`
        .donation-form-card {
          position: sticky;
          top: 100px;
          padding: 3rem 2.5rem;
          text-align: center;
        }

        .icon-wrapper {
          width: 60px;
          height: 60px;
          background: var(--primary-light);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          font-size: 2rem;
        }

        h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: var(--slate-900);
        }

        .notice-text {
          color: var(--slate-600);
          margin-bottom: 1.5rem;
          font-size: 1rem;
          line-height: 1.6;
        }

        .highlight-box {
          background: var(--slate-50);
          border: 1px dashed var(--slate-300);
          padding: 1.25rem;
          border-radius: 12px;
          margin-bottom: 2rem;
        }

        .highlight-box p {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--primary);
        }

        .redirect-btn {
          width: 100%;
          display: flex;
          gap: 0.75rem;
          justify-content: center;
          align-items: center;
          font-size: 1.1rem !important;
          padding: 1.1rem !important;
          margin-bottom: 1.5rem;
          box-shadow: 0 10px 20px rgba(var(--secondary-hsl), 0.2);
        }

        .arrow {
          transition: transform 0.3s ease;
        }

        .redirect-btn:hover .arrow {
          transform: translateX(5px);
        }

        .trust-note {
          font-size: 0.8rem;
          color: var(--slate-500);
        }

        @media (max-width: 480px) {
          .donation-form-card {
            padding: 2rem 1.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default DonationForm;
