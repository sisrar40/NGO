"use client";
import React from 'react';
import DonationForm from '@/components/DonationForm';

export default function DonateLanding() {
  return (
    <div className="donate-landing">
      <section className="page-header">
        <div className="container">
          <span className="section-subtitle">JOIN THE MOVEMENT</span>
          <h1 className="animate-up">Your Support Makes a Difference</h1>
          <p className="animate-up">We have partnered with True Hope Foundation to streamline our impact and reach more lives.</p>
        </div>
      </section>

      <section className="donate-content">
        <div className="container grid-2">
          <div className="donate-intro">
            <h2>Why Give?</h2>
            <p className="main-desc">At HUNAR SIKHO FOUNDATION, we are committed to full transparency. By supporting our partner foundation, you directly contribute to our ongoing field programs in education and skill development.</p>

            <div className="impact-grid">
              <div className="impact-item">
                <span className="icon">🍱</span>
                <p><strong>Nutrition:</strong> Ensuring every child has access to healthy meals during their studies.</p>
              </div>
              <div className="impact-item">
                <span className="icon">📚</span>
                <p><strong>Education:</strong> Providing quality textbooks and stationary to rural schools.</p>
              </div>
              <div className="impact-item">
                <span className="icon">🛠️</span>
                <p><strong>Skills:</strong> Supporting workshops that teach vocational skills to dropouts.</p>
              </div>
            </div>

            <div className="transparency-notice glass-card">
              <h3>Our Partnership</h3>
              <p>Has Hunar Sikho Foundation works in close collaboration with <strong>True Hope Foundation</strong> for financial management and scaling operations. All contributions are now processed through their secure portal to ensure maximum efficiency.</p>
            </div>
          </div>

          <div className="donate-form-column">
            <DonationForm campaignTitle="HUNAR SIKHO FOUNDATION" />
          </div>
        </div>
      </section>

      <style jsx>{`
        .donate-landing {
          padding-top: 100px;
          padding-bottom: 120px;
        }

        .page-header {
          padding: 100px 0 60px;
          text-align: center;
          background: radial-gradient(circle at center, var(--primary-light) 0%, transparent 70%);
        }

        .section-subtitle {
          color: var(--secondary);
          font-weight: 800;
          font-size: 0.85rem;
          letter-spacing: 2px;
          display: block;
          margin-bottom: 1rem;
        }

        h1 { font-size: 3.5rem; margin-bottom: 1.5rem; font-family: var(--font-outfit); }
        .page-header p { font-size: 1.25rem; color: var(--slate-600); max-width: 700px; margin: 0 auto; }

        .grid-2 {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 5rem;
          margin-top: 4rem;
          align-items: start;
        }

        h2 { font-size: 2.5rem; margin-bottom: 1.5rem; font-family: var(--font-outfit); }
        .main-desc { font-size: 1.25rem; color: var(--slate-600); margin-bottom: 3rem; line-height: 1.7; }

        .impact-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          margin-bottom: 4rem;
        }

        .impact-item {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1.75rem;
          background: white;
          border-radius: 16px;
          border: 1px solid var(--slate-100);
          box-shadow: var(--shadow-sm);
          transition: all 0.3s ease;
        }

        .impact-item:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
          border-color: var(--primary-light);
        }

        .impact-item .icon { 
          font-size: 2rem; 
          background: var(--slate-50);
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
        }
        
        .impact-item p { margin: 0; color: var(--slate-600); }
        .impact-item strong { color: var(--slate-900); display: block; margin-bottom: 4px; font-size: 1.1rem; }

        .transparency-notice { 
          padding: 2.5rem; 
          border-left: 4px solid var(--primary);
        }
        
        .transparency-notice h3 { margin-bottom: 1rem; }
        .transparency-notice p { line-height: 1.7; font-size: 1rem; }

        @media (max-width: 1024px) {
          .donate-landing { padding-top: 80px; }
          .grid-2 { grid-template-columns: 1fr; gap: 4rem; }
          .donate-form-column { order: -1; margin-bottom: 3rem; }
          h1 { font-size: 2.75rem; }
          .page-header { padding: 80px 20px 40px; }
        }

        @media (max-width: 640px) {
          h1 { font-size: 2.25rem; }
          .page-header p { font-size: 1.1rem; }
        }
      `}</style>
    </div>
  );
}
