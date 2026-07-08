"use client";
import React from 'react';
import Link from 'next/link';

const Footer = () => {
  const donationUrl = "https://truehopefoundation.in/";
  const [year, setYear] = React.useState(new Date().getFullYear());

  React.useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="footer bg-dark">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="logo">
            <span className="logo-text">HUNAR SIKHO</span>
            <span className="logo-subtext">FOUNDATION</span>
          </Link>
          <p className="footer-desc">
            We are dedicated to bridging the educational gap for India's underprivileged youth through quality learning and vocational skill-building.
          </p>
          <div className="trust-boosters">
            <div className="trust-item">
              <span className="icon">🛡️</span>
              <div>
                <strong>80G Benefit</strong>
                <p>Tax deductions available</p>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-links-group">
          <div className="footer-links">
            <h4>Organization</h4>
            <Link href="/about">Our Mission</Link>
            <Link href="/campaigns">Initiatives</Link>
            <Link href="/gallery">Social Impact</Link>
            <Link href="/contact">Contact</Link>
          </div>

          <div className="footer-links">
            <h4>Support</h4>
            <a href={donationUrl} target="_blank" rel="noopener noreferrer">Donate Now</a>
            <Link href="/contact">Volunteer</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>

        <div className="footer-cta">
          <h4>Newsletter</h4>
          <p>Join our mission and track our impact monthly.</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Email address" required />
            <button type="submit" className="btn btn-primary btn-small">Join</button>
          </form>
          <div className="social-links">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="LinkedIn">LI</a>
            <a href="#" aria-label="Twitter">TW</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-flex">
          <p>&copy; {year} Has Hunar Sikho Foundation. All Rights Reserved.</p>
          <p className="legal-info">Registered NGO. Section 80G Compliant.</p>
        </div>
      </div>

      <style jsx>{`
        .footer {
          padding: 100px 0 0 0;
          color: white;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.2fr 1.5fr 1fr;
          gap: 6rem;
          padding-bottom: 80px;
        }

        .footer-brand .logo-text { color: white; }
        .footer-brand .logo-subtext { color: var(--slate-300); }
        
        .footer-desc {
          margin: 1.5rem 0 2.5rem;
          color: var(--slate-200);
          font-size: 0.95rem;
          line-height: 1.8;
          max-width: 320px;
        }

        .trust-boosters {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .trust-item {
          display: flex;
          gap: 1rem;
          align-items: center;
          background: rgba(255, 255, 255, 0.03);
          padding: 1rem 1.25rem;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .trust-item .icon { font-size: 1.5rem; }
        .trust-item strong { display: block; font-size: 0.9rem; color: white; }
        .trust-item p { font-size: 0.75rem; color: var(--slate-200); margin: 0; }

        .footer-links-group {
          display: flex;
          gap: 5rem;
        }

        h4 {
          color: white;
          margin-bottom: 2rem;
          font-size: 1rem;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-weight: 800;
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .footer-links a {
          color: var(--slate-200);
          text-decoration: none;
          transition: all 0.3s ease;
          font-size: 0.95rem;
          font-weight: 500;
        }
 Simon

        .footer-links a:hover {
          color: var(--secondary);
          transform: translateX(4px);
        }

        .footer-cta p {
          color: var(--slate-200);
          font-size: 0.9rem;
          margin-bottom: 1.5rem;
        }

        .newsletter-form {
          display: flex;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 6px;
          border-radius: 50px;
          margin-bottom: 2rem;
        }

        .newsletter-form input {
          background: transparent;
          border: none;
          padding: 0.75rem 1.25rem;
          color: white;
          flex: 1;
          font-size: 0.9rem;
        }

        .newsletter-form input:focus { outline: none; }

        .btn-small { padding: 0.6rem 1.5rem !important; font-size: 0.85rem !important; }

        .social-links {
          display: flex;
          gap: 1rem;
        }

        .social-links a {
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          font-size: 0.75rem;
          font-weight: 800;
          color: var(--slate-400);
          text-decoration: none;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .social-links a:hover {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
          transform: translateY(-4px);
        }

        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          padding: 2.5rem 0;
          margin-top: 5rem;
          font-size: 0.85rem;
          color: var(--slate-300);
          font-weight: 500;
        }

        .footer-bottom-flex {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        @media (max-width: 1200px) {
          .footer-grid { grid-template-columns: 1fr 1fr; gap: 4rem; }
          .footer-cta { grid-column: span 2; }
        }

        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr; gap: 4rem; }
          .footer-cta { grid-column: span 1; }
          .footer-links-group { gap: 3rem; justify-content: space-between; }
          .footer-bottom-flex { flex-direction: column; gap: 1rem; text-align: center; }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
