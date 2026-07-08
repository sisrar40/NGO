"use client";
import React from 'react';
import ProgressBar from '@/components/ProgressBar';
import DonationForm from '@/components/DonationForm';

const CampaignContent = ({ campaign }) => {
  return (
    <div className="campaign-detail-page">
      <section className="campaign-hero">
        <div className="container grid-2">
          <div className="campaign-info">
            <span className="campaign-tag">Active Campaign</span>
            <h1>{campaign.title}</h1>
            <p className="description">{campaign.description}</p>
            
            <div className="impact-list">
              <h3>What your donation provides:</h3>
              <ul>
                {campaign.impacts.map((item, index) => (
                  <li key={index}>✅ {item}</li>
                ))}
              </ul>
            </div>

            <div className="transparency-box glass-card">
              <h4>Transparency Note</h4>
              <p>{campaign.transparency}</p>
            </div>
          </div>

          <div className="campaign-donation-sidebar">
            <div className="image-wrapper">
              <img src={campaign.image} alt={campaign.title} />
            </div>
            
            <div className="progress-section">
              <ProgressBar raised={campaign.raised} goal={campaign.goal} />
            </div>

            <DonationForm campaignTitle={campaign.title} />
          </div>
        </div>
      </section>

      <style jsx>{`
        .campaign-detail-page {
          padding-top: 180px;
          padding-bottom: 120px;
          background: #f8fafc;
        }

        .grid-2 {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 5rem;
          align-items: start;
        }

        .campaign-tag {
          display: inline-block;
          background: var(--primary-light);
          color: var(--primary);
          padding: 6px 16px;
          border-radius: 50px;
          font-weight: 700;
          text-transform: uppercase;
          font-size: 0.85rem;
          letter-spacing: 1px;
          margin-bottom: 1.5rem;
        }

        h1 {
          font-size: 3.5rem;
          margin-bottom: 1.5rem;
          line-height: 1.1;
        }

        .description {
          font-size: 1.25rem;
          color: var(--slate-600);
          margin-bottom: 3rem;
          line-height: 1.7;
        }

        .impact-list {
          margin-bottom: 3rem;
        }

        .impact-list h3 {
          font-size: 1.5rem;
          margin-bottom: 2rem;
          color: var(--slate-900);
        }

        .impact-list ul {
          list-style: none;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .impact-list li {
          font-weight: 600;
          color: var(--slate-700);
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .transparency-box {
          padding: 2rem;
          border-left: 4px solid var(--primary);
          background: white;
          border-radius: 0 16px 16px 0;
        }

        .transparency-box h4 {
          margin-bottom: 0.75rem;
          color: var(--primary);
          font-size: 1.1rem;
        }

        .transparency-box p {
          font-size: 0.95rem;
          color: var(--slate-500);
        }

        .image-wrapper {
          border-radius: 32px;
          overflow: hidden;
          margin-bottom: 2.5rem;
          box-shadow: var(--shadow-xl);
        }

        .image-wrapper img {
          width: 100%;
          display: block;
        }

        .progress-section {
          background: white;
          padding: 2.5rem;
          border-radius: 24px;
          margin-bottom: 2.5rem;
          box-shadow: var(--shadow-lg);
        }

        @media (max-width: 1024px) {
          .grid-2 { grid-template-columns: 1fr; gap: 3rem; }
          .campaign-donation-sidebar { order: -1; }
          .impact-list ul { grid-template-columns: 1fr; }
          .campaign-detail-page { padding-top: 140px; }
        }

        @media (max-width: 640px) {
          h1 { font-size: 2.25rem; }
          .progress-section { padding: 1.5rem; }
        }
      `}</style>
    </div>
  );
};

export default CampaignContent;
