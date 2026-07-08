"use client";
import React, { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

const StickyMobileDonate = () => {
  const [visible, setVisible] = useState(false);
  const donationUrl = "https://truehopefoundation.in/";

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling 600px
      setVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="sticky-mobile-bar desktop-hide">
      <div className="bar-content">
        <div className="text-info">
          <span className="label">Next Goal</span>
          <span className="value">₹1,00,000</span>
        </div>
        <a 
          href={donationUrl} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn btn-secondary donate-btn"
        >
          <Heart size={16} fill="currentColor" />
          Donate Now
        </a>
      </div>

      <style jsx>{`
        .sticky-mobile-bar {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          background: var(--glass-bg);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-top: 1px solid var(--glass-border);
          padding: 1rem 1.5rem calc(1rem + env(safe-area-inset-bottom));
          z-index: 1000;
          box-shadow: 0 -10px 25px rgba(0,0,0,0.1);
          animation: slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes slideUp {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }

        .bar-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 600px;
          margin: 0 auto;
        }

        .text-info {
          display: flex;
          flex-direction: column;
        }

        .label {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--slate-500);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .value {
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--slate-900);
          font-family: var(--font-outfit);
        }

        .donate-btn {
          padding: 0.75rem 1.5rem !important;
          font-size: 0.95rem !important;
          display: flex;
          gap: 0.5rem;
          box-shadow: 0 4px 12px rgba(249, 115, 22, 0.3);
        }

        @media (min-width: 1025px) {
          .desktop-hide { display: none; }
        }
      `}</style>
    </div>
  );
};

export default StickyMobileDonate;
