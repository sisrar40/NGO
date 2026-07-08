"use client";
import React from 'react';

export default function TermsOfService() {
  return (
    <div className="legal-page">
      <section className="page-header">
        <div className="container">
          <h1 className="animate-up">Terms of Service</h1>
          <p className="animate-up">Last Updated: October 2023</p>
        </div>
      </section>

      <section className="legal-content">
        <div className="container glass-card">
          <h2>1. Acceptance of Terms</h2>
          <p>By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement.</p>

          <h2>2. Use of the Site</h2>
          <p>You agree to use the site only for lawful purposes and in a way that does not infringe the rights of others or restrict their use and enjoyment of the site.</p>

          <h2>3. Donation Terms</h2>
          <p>Donations made through this site are processed by True Hope Foundation. All donations are voluntary and non-refundable unless otherwise specified by law.</p>

          <h2>4. Content</h2>
          <p>All content provided on this site is for informational purposes only. The HUNAR SIKHO FOUNDATION makes no representations as to the accuracy or completeness of any information on this site.</p>

          <h2>5. Modifications</h2>
          <p>We reserve the right to change these terms at any time by posting changes online. Your continued use of this site after changes are posted constitutes your acceptance of this agreement as modified.</p>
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
