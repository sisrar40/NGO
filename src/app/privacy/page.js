"use client";
import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="legal-page">
      <section className="page-header">
        <div className="container">
          <h1 className="animate-up">Privacy Policy</h1>
          <p className="animate-up">Last Updated: October 2023</p>
        </div>
      </section>

      <section className="legal-content">
        <div className="container glass-card">
          <h2>1. Information We Collect</h2>
          <p>We collect information you provide directly to us, such as when you make a donation, sign up for our newsletter, or contact us for volunteer opportunities.</p>
          
          <h2>2. How We Use Your Information</h2>
          <p>We use the information we collect to communicate with you, process your donations, and send you updates about our programs and impact.</p>
          
          <h2>3. Sharing of Information</h2>
          <p>We do not share your personal information with third parties except as required by law or carefully selected partners like True Hope Foundation for processing donations.</p>
          
          <h2>4. Security</h2>
          <p>We take reasonable measures to help protect your information from loss, theft, and unauthorized access.</p>
          
          <h2>5. Contact Us</h2>
          <p>If you have any questions about this Privacy Policy, please contact us at info@hashunarsikho.org.</p>
        </div>
      </section>

      <style jsx>{`
        .legal-page { padding-bottom: 120px; }
        .page-header {
          padding-top: 180px;
          padding-bottom: 80px;
          background: radial-gradient(circle at center, var(--primary-light) 0%, transparent 70%);
          text-align: center;
        }
        h1 { font-size: 3.5rem; margin-bottom: 1rem; font-family: var(--font-outfit); }
        .page-header p { font-size: 1.1rem; color: var(--slate-500); }
        
        .legal-content { margin-top: 4rem; }
        .legal-content :global(.glass-card) { padding: 4rem; max-width: 900px; margin: 0 auto; }
        
        h2 { font-size: 1.75rem; margin: 3rem 0 1.5rem; font-family: var(--font-outfit); color: var(--primary); }
        h2:first-child { margin-top: 0; }
        p { font-size: 1.1rem; line-height: 1.7; color: var(--slate-600); margin-bottom: 2rem; }
        
        @media (max-width: 1024px) {
          .page-header { padding-top: 140px; }
          h1 { font-size: 2.75rem; }
          .legal-content :global(.glass-card) { padding: 2.5rem; }
        }
      `}</style>
    </div>
  );
}
