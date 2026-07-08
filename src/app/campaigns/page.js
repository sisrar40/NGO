"use client";
import React from 'react';
import { motion } from 'framer-motion';
import CampaignCard from '@/components/CampaignCard';

export default function Campaigns() {
  const allCampaigns = [
    {
      id: 1,
      title: "Digital Literacy for Rural Schools",
      excerpt: "Equipping rural communities with basic computers and internet access to unlock global knowledge.",
      raised: 65000,
      goal: 150000,
      image: "/premium-classroom.png",
      tag: "Digital Skills",
      slug: "digital-literacy"
    },
    {
      id: 2,
      title: "University Scholarship Fund",
      excerpt: "Supporting bright minds from low-income families to complete their higher education degrees.",
      raised: 120000,
      goal: 200000,
      image: "/about-mission.png",
      tag: "Scholarships",
      slug: "scholarship-fund"
    },
    {
      id: 3,
      title: "Women's Vocational Training",
      excerpt: "Providing sewing machines and entrepreneurial mentorship to women for financial independence.",
      raised: 35000,
      goal: 50000,
      image: "/campaign-books.png",
      tag: "Vocational",
      slug: "women-training"
    }
  ];

  const fadeUp = {
    initial: { opacity: 0, translateY: 30 },
    whileInView: { opacity: 1, translateY: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  return (
    <div className="campaigns-page">
      <section className="page-header-premium">
        <div className="container">
          <motion.div {...fadeUp}>
            <span className="section-subtitle">ACTIVE INITIATIVES</span>
            <h1>Help Us <span>Empower</span></h1>
            <p>Every campaign is a step towards a brighter future. Your contribution directly funds these ground-level missions.</p>
          </motion.div>
        </div>
      </section>

      <section className="campaigns-grid-section">
        <div className="container">
          <div className="campaign-grid">
            {allCampaigns.map((campaign, i) => (
              <motion.div 
                key={campaign.id} 
                {...fadeUp}
                transition={{ delay: i * 0.1, duration: 0.8 }}
              >
                <CampaignCard campaign={campaign} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Logic Section */}
      <section className="how-it-works bg-subtle">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-subtitle">OUR PROCESS</span>
            <h2>How Your <span>Gift Matters</span></h2>
          </div>
          <div className="logic-grid">
            <div className="logic-card glass-card">
              <span className="step-num">01</span>
              <h4>Strategic Deployment</h4>
              <p>We analyze ground-level data to identify communities with the highest educational gaps.</p>
            </div>
            <div className="logic-card glass-card">
              <span className="step-num">02</span>
              <h4>Direct Resource Allocation</h4>
              <p>Funds are immediately used for books, tech kits, and hiring certified vocational trainers.</p>
            </div>
            <div className="logic-card glass-card">
              <span className="step-num">03</span>
              <h4>Impact Auditing</h4>
              <p>Donors receive quarterly impact reports showcasing exactly how their funds transformed lives.</p>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .page-header-premium {
          padding-top: 200px;
          padding-bottom: 120px;
          text-align: center;
          background: radial-gradient(circle at center, var(--primary-light) 0%, transparent 70%);
        }

        h1 span { color: var(--primary); }
        .page-header-premium p { max-width: 600px; margin: 0 auto; font-size: 1.25rem; }

        .campaigns-grid-section { padding: 100px 0; }
        .campaign-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3rem; }

        .how-it-works { padding: 140px 0; }
        .logic-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3rem; margin-top: 4rem; }
        .logic-card { text-align: center; padding: 3rem !important; }
        .step-num { 
          font-size: 4rem; font-weight: 900; color: var(--slate-100); 
          display: block; margin-bottom: 1rem; line-height: 1; 
          font-family: var(--font-outfit);
        }
        .logic-card h4 { font-size: 1.4rem; margin-bottom: 1rem; color: var(--slate-900); font-weight: 800; }
        .logic-card p { font-size: 1rem; color: var(--slate-500); }

        @media (max-width: 1024px) {
          .campaign-grid { grid-template-columns: 1fr 1fr; }
          .logic-grid { grid-template-columns: 1fr; }
        }

        @media (max-width: 640px) {
          .campaign-grid { grid-template-columns: 1fr; }
          .page-header-premium { padding-top: 160px; }
          h1 { font-size: 2.5rem; }
        }
      `}</style>
    </div>
  );
}
