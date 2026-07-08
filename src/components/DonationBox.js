"use client";
import React, { useState } from 'react';
import { Heart, ShieldCheck, Zap, CheckCircle2 } from 'lucide-react';

const PRESETS = [
  { value: 500, label: "₹500", impact: "Provides stationery for 2 kids for a month" },
  { value: 1000, label: "₹1,000", impact: "Covers a full education kit for one student" },
  { value: 2500, label: "₹2,500", impact: "Holistic care for one underprivileged child" },
  { value: 5000, label: "₹5,000", impact: "Sponsors a child's complete term of learning" },
];

export default function DonationBox() {
  const [selected, setSelected] = useState(1000);
  const [custom, setCustom] = useState('');
  const donationUrl = "https://truehopefoundation.in/";

  const activePreset = PRESETS.find(p => p.value === selected);
  const impactMsg = custom
    ? `Your ₹${Number(custom).toLocaleString('en-IN')} can spark lasting change.`
    : activePreset?.impact ?? "Every contribution creates a ripple effect.";

  return (
    <div className="dbox">
      {/* Header */}
      <div className="dbox-header">
        <div className="tax-badge">
          <Zap size={13} />
          <span>80G TAX BENEFIT</span>
        </div>
        <h3>Make an Impact</h3>
        <p>Support the HUNAR SIKHO FOUNDATION</p>
      </div>


      {/* Impact Hint */}
      <div className="impact-hint">
        <CheckCircle2 size={15} className="impact-icon" />
        <span>{impactMsg}</span>
      </div>

      {/* CTA */}
      <a
        href={donationUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="donate-btn"
      >
        <Heart size={18} fill="currentColor" />
        Donate Now
      </a>

      {/* Trust */}
      <div className="trust-row">
        <span><ShieldCheck size={13} /> Secure &amp; Encrypted</span>
        <span><CheckCircle2 size={13} /> Trusted by 1k+ Donors</span>
      </div>

      <style jsx>{`
        .dbox {
          background: white;
          border-radius: 28px;
          padding: 2.5rem;
          box-shadow:
            0 4px 6px rgba(15,23,42,0.04),
            0 24px 60px rgba(15,23,42,0.12);
          border: 1px solid #f1f5f9;
          width: 100%;
          max-width: 420px;
        }

        /* Header */
        .dbox-header { text-align: center; margin-bottom: 2rem; }
        .tax-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: #fff7ed;
          color: #c2410c;
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          padding: 6px 14px;
          border-radius: 100px;
          margin-bottom: 1rem;
          border: 1px solid #fed7aa;
        }
        .dbox-header h3 {
          font-size: 1.6rem;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 0.5rem;
          font-family: var(--font-outfit);
        }
        .dbox-header p {
          font-size: 0.9rem;
          color: #64748b;
        }

        /* Pills */
        .pill-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }
        .pill {
          padding: 0.95rem 1rem;
          border-radius: 14px;
          border: 1.5px solid #e2e8f0;
          background: white;
          font-size: 1.05rem;
          font-weight: 700;
          color: #475569;
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.22, 1, 0.36, 1);
          font-family: var(--font-outfit);
        }
        .pill:hover {
          border-color: #0f766e;
          color: #0f766e;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(15,118,110,0.12);
        }
        .pill-active {
          background: #0f766e;
          border-color: #0f766e;
          color: white;
          box-shadow: 0 8px 24px rgba(15,118,110,0.35);
          transform: translateY(-2px);
        }
        .pill-active:hover {
          background: #0d5e57;
          border-color: #0d5e57;
          color: white;
        }

        /* Custom Input */
        .custom-wrap {
          position: relative;
          margin-bottom: 1rem;
        }
        .rupee {
          position: absolute;
          left: 1.1rem;
          top: 50%;
          transform: translateY(-50%);
          font-weight: 700;
          color: #94a3b8;
          font-size: 1.1rem;
          pointer-events: none;
        }
        .custom-wrap input {
          width: 100%;
          padding: 0.95rem 1rem 0.95rem 2.4rem;
          border-radius: 14px;
          border: 1.5px solid #e2e8f0;
          font-size: 1.05rem;
          font-weight: 700;
          color: #0f172a;
          background: #f8fafc;
          transition: all 0.25s ease;
          outline: none;
          font-family: var(--font-outfit);
        }
        .custom-wrap input::placeholder { color: #94a3b8; font-weight: 500; }
        .custom-wrap input:focus,
        .custom-wrap input.has-val {
          border-color: #0f766e;
          background: white;
          box-shadow: 0 0 0 4px rgba(15,118,110,0.1);
        }

        /* Impact hint */
        .impact-hint {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          background: #f0fdfa;
          border: 1px dashed #99f6e4;
          border-radius: 12px;
          padding: 0.9rem 1rem;
          margin-bottom: 1.5rem;
          font-size: 0.88rem;
          color: #134e4a;
          font-weight: 600;
          line-height: 1.45;
        }
        .impact-icon { color: #0f766e; flex-shrink: 0; margin-top: 1px; }

        /* Donate Button */
        .donate-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          width: 100%;
          padding: 1.1rem;
          background: #f97316;
          color: white;
          font-size: 1.1rem;
          font-weight: 800;
          border-radius: 14px;
          text-decoration: none;
          border: none;
          cursor: pointer;
          margin-bottom: 1.25rem;
          transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
          box-shadow: 0 8px 28px rgba(249,115,22,0.4);
          font-family: var(--font-outfit);
          letter-spacing: -0.01em;
        }
        .donate-btn:hover {
          background: #ea6c0a;
          transform: translateY(-3px);
          box-shadow: 0 16px 40px rgba(249,115,22,0.55);
        }

        /* Trust Row */
        .trust-row {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          flex-wrap: wrap;
        }
        .trust-row span {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.75rem;
          font-weight: 700;
          color: #64748b;
          letter-spacing: 0.01em;
        }

        @media (max-width: 480px) {
          .dbox { padding: 2rem 1.5rem; border-radius: 20px; }
        }
      `}</style>
    </div>
  );
}
