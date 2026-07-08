"use client";
import React from 'react';
import Link from 'next/link';
import ProgressBar from './ProgressBar';
import { ArrowRight } from 'lucide-react';

const CampaignCard = ({ campaign }) => {
  const pct = Math.min(Math.round((campaign.raised / campaign.goal) * 100), 100);

  return (
    <div className="ccard">
      {/* Image */}
      <div className="ccard-img-wrap">
        <div
          className="ccard-img"
          style={{ backgroundImage: `url(${campaign.image})` }}
        />
        <div className="ccard-img-scrim" />
        <span className="ccard-tag">{campaign.tag}</span>
        <div className="ccard-pct-badge">{pct}% Funded</div>
      </div>

      {/* Body */}
      <div className="ccard-body">
        <h3 className="ccard-title">{campaign.title}</h3>
        <p className="ccard-excerpt">{campaign.excerpt}</p>

        {/* Progress */}
        <div className="ccard-progress">
          <div className="ccard-progress-track">
            <div className="ccard-progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="ccard-amounts">
            <span className="raised">₹{campaign.raised.toLocaleString('en-IN')} raised</span>
            <span className="goal">of ₹{campaign.goal.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="ccard-footer">
          <Link href={`/campaigns/${campaign.slug}`} className="ccard-link">
            Read More <ArrowRight size={15} />
          </Link>
          <a
            href="https://truehopefoundation.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="ccard-donate"
          >
            Donate
          </a>
        </div>
      </div>

      <style jsx>{`
        .ccard {
          background: white;
          border-radius: 24px;
          overflow: hidden;
          border: 1px solid #f1f5f9;
          box-shadow: 0 4px 16px rgba(15,23,42,0.06);
          display: flex;
          flex-direction: column;
          height: 100%;
          transition: all 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ccard:hover {
          transform: translateY(-10px);
          box-shadow: 0 32px 64px rgba(15,23,42,0.14);
          border-color: transparent;
        }

        /* Image */
        .ccard-img-wrap {
          position: relative;
          height: 230px;
          overflow: hidden;
        }
        .ccard-img {
          width: 100%; height: 100%;
          background-size: cover;
          background-position: center;
          transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ccard:hover .ccard-img { transform: scale(1.08); }
        .ccard-img-scrim {
          position: absolute; inset: 0;
          background: linear-gradient(to bottom, rgba(15,23,42,0.1) 0%, rgba(15,23,42,0.55) 100%);
        }
        .ccard-tag {
          position: absolute;
          top: 1.1rem; left: 1.1rem;
          background: white;
          color: #0f766e;
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 5px 12px;
          border-radius: 100px;
          box-shadow: 0 4px 12px rgba(15,23,42,0.12);
        }
        .ccard-pct-badge {
          position: absolute;
          bottom: 1.1rem; right: 1.1rem;
          background: rgba(15,23,42,0.75);
          color: white;
          font-size: 0.7rem;
          font-weight: 800;
          padding: 5px 12px;
          border-radius: 100px;
          backdrop-filter: blur(6px);
          letter-spacing: 0.04em;
        }

        /* Body */
        .ccard-body {
          padding: 2rem;
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .ccard-title {
          font-size: 1.25rem;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 0.75rem;
          line-height: 1.3;
          font-family: var(--font-outfit);
        }
        .ccard-excerpt {
          font-size: 0.92rem;
          color: #64748b;
          line-height: 1.6;
          margin-bottom: 1.5rem;
          flex: 1;
        }

        /* Progress */
        .ccard-progress { margin-bottom: 1.75rem; }
        .ccard-progress-track {
          width: 100%;
          height: 7px;
          background: #f1f5f9;
          border-radius: 100px;
          overflow: hidden;
          margin-bottom: 0.6rem;
        }
        .ccard-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #0f766e, #14b8a6);
          border-radius: 100px;
          transition: width 1s ease;
        }
        .ccard-amounts { display: flex; justify-content: space-between; align-items: center; }
        .raised { font-size: 0.85rem; font-weight: 800; color: #0f766e; }
        .goal { font-size: 0.8rem; color: #94a3b8; font-weight: 600; }

        /* Footer */
        .ccard-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 1.25rem;
          border-top: 1px solid #f1f5f9;
        }
        .ccard-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: #0f766e;
          font-weight: 700;
          font-size: 0.9rem;
          text-decoration: none;
          transition: gap 0.2s ease;
        }
        .ccard-link:hover { gap: 0.7rem; color: #0d5e57; }
        .ccard-donate {
          display: inline-flex;
          align-items: center;
          background: #0f766e;
          color: white;
          padding: 0.65rem 1.4rem;
          border-radius: 100px;
          font-weight: 700;
          font-size: 0.88rem;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px rgba(15,118,110,0.25);
        }
        .ccard-donate:hover {
          background: #0d5e57;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(15,118,110,0.35);
        }
      `}</style>
    </div>
  );
};

export default CampaignCard;
