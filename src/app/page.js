"use client";
import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Heart, Users, GraduationCap, BookOpen, ChevronRight,
  ShieldCheck, CheckCircle2, Quote, Star, ArrowRight, Zap, Award
} from 'lucide-react';
import CampaignCard from '@/components/CampaignCard';
import DonationBox from '@/components/DonationBox';

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
};

const stagger = (i) => ({
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }
});

export default function Home() {
  const donationUrl = "https://truehopefoundation.in/";

  const featuredCampaigns = [
    {
      id: 1,
      title: "Digital Literacy for Rural Schools",
      excerpt: "Equipping rural communities with computers and internet access to unlock global knowledge.",
      raised: 65000,
      goal: 150000,
      image: "/premium-classroom.png",
      tag: "Digital Skills",
      slug: "digital-literacy"
    },
    {
      id: 2,
      title: "University Scholarship Fund",
      excerpt: "Supporting bright minds from low-income families to complete their higher education.",
      raised: 120000,
      goal: 200000,
      image: "/about-mission.png",
      tag: "Scholar­ships",
      slug: "scholarship-fund"
    },
    {
      id: 3,
      title: "Women's Vocational Training",
      excerpt: "Providing mentorship and tools to women for entrepreneurship and financial independence.",
      raised: 35000,
      goal: 50000,
      image: "/campaign-books.png",
      tag: "Vocational",
      slug: "women-training"
    }
  ];

  const stats = [
    { icon: Users, label: "Students Empowered", value: "500+", color: "teal" },
    { icon: Heart, label: "Active Volunteers", value: "100+", color: "orange" },
    { icon: GraduationCap, label: "Scholarships Given", value: "80+", color: "teal" },
    { icon: Award, label: "Districts Reached", value: "12+", color: "orange" },
  ];

  const impactLevels = [
    { amount: "₹500", icon: BookOpen, label: "Books & Stationery", desc: "Stationery for 2 kids for a month" },
    { amount: "₹1,000", icon: GraduationCap, label: "School Kit", desc: "Complete kit for one underprivileged student" },
    { amount: "₹5,000", icon: Star, label: "Sponsor Education", desc: "Sponsor a child's full term of learning" },
  ];

  return (
    <div className="page-root">

      {/* ─── HERO ─────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-media">
          <img src="/premium-hero.png" alt="Child studying" className="hero-img" />
          <div className="hero-scrim" />
        </div>

        <div className="container hero-layout">
          {/* Left — text */}
          <motion.div
            className="hero-left"
            initial={{ opacity: 0, x: -48 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-eyebrow">
              <span className="live-dot" />
              Join 1,000+ Active Donors
            </div>

            <h1 className="hero-h1">
              Give a Child<br />
              the Power of<br />
              <span className="h1-accent">Education</span>
            </h1>

            <p className="hero-sub">
              Your small contribution can change a life forever.
            </p>

            <div className="hero-actions">
              <a href={donationUrl} target="_blank" rel="noopener noreferrer" className="btn-hero-primary">
                Donate Now <ChevronRight size={20} strokeWidth={2.5} />
              </a>
            </div>

            <div className="hero-trust">
              <span><ShieldCheck size={15} /> 100% Secure Payments</span>
              <span><CheckCircle2 size={15} /> 80G Tax Benefits</span>
            </div>
          </motion.div>

          {/* Right — Donation Box */}
          <motion.div
            className="hero-right"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <DonationBox />
          </motion.div>
        </div>
      </section>

      {/* ─── STATS STRIP ──────────────────────────────────── */}
      <section className="stats-strip">
        <div className="container">
          <div className="stats-grid">
            {stats.map((s, i) => (
              <motion.div key={s.label} className="stat-card" {...stagger(i)}>
                <div className={`stat-icon ${s.color}`}>
                  <s.icon size={22} />
                </div>
                <div>
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROBLEM / STORY ──────────────────────────────── */}
      <section className="story-section">
        <div className="container story-layout">
          <motion.div className="story-img-col" {...fadeUp}>
            <div className="story-img-frame">
              <img src="/premium-classroom.png" alt="Children in classroom" className="story-img" />
              <div className="story-float-card">
                <Heart size={20} className="float-icon" />
                <div>
                  <strong>32 Million</strong>
                  <span>children in India lack basic education</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div className="story-text-col" {...fadeUp} transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
            <span className="eyebrow">THE CHALLENGE</span>
            <h2>Millions of children still <span>lack access</span> to basic education</h2>
            <p className="story-lead">
              Poverty, geography, and systemic gaps rob millions of Indian children of their right to learn.
              At HUNAR SIKHO FOUNDATION, we bridge that gap — one child at a time.
            </p>
            <ul className="pain-list">
              <li><CheckCircle2 size={18} className="check-icon" /><span>Over 6 million children drop out before completing primary school every year.</span></li>
              <li><CheckCircle2 size={18} className="check-icon" /><span>Girls in rural areas face 3× higher risk of never attending school.</span></li>
              <li><CheckCircle2 size={18} className="check-icon" /><span>Lack of vocational skills keeps youth trapped in generational poverty.</span></li>
            </ul>
            <Link href="/about" className="btn-teal">
              Discover Our Impact <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─── CAMPAIGNS ────────────────────────────────────── */}
      <section className="campaigns-section">
        <div className="container">
          <motion.div className="section-head" {...fadeUp}>
            <span className="eyebrow">CURRENT INITIATIVES</span>
            <h2>How You Can <span>Help Today</span></h2>
            <p className="section-sub">Choose a cause that speaks to you and track exactly how your contribution transforms lives.</p>
          </motion.div>

          <div className="campaign-grid">
            {featuredCampaigns.map((c, i) => (
              <motion.div key={c.id} {...stagger(i)}>
                <CampaignCard campaign={c} />
              </motion.div>
            ))}
          </div>

          <motion.div className="campaigns-cta" {...fadeUp}>
            <Link href="/campaigns" className="btn-outline-teal">
              View All Campaigns <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ─── IMPACT LADDER ────────────────────────────────── */}
      <section className="impact-section">
        <div className="container">
          <motion.div className="section-head" {...fadeUp}>
            <span className="eyebrow">YOUR IMPACT</span>
            <h2>How Your <span>Donation Helps</span></h2>
          </motion.div>

          <div className="impact-grid">
            {impactLevels.map((item, i) => (
              <motion.div key={item.amount} className="impact-card" {...stagger(i)}>
                <div className="impact-amount">{item.amount}</div>
                <div className="impact-icon-wrap">
                  <item.icon size={28} />
                </div>
                <h4 className="impact-label">{item.label}</h4>
                <p className="impact-desc">{item.desc}</p>
                <a href={donationUrl} target="_blank" rel="noopener noreferrer" className="impact-cta">
                  Donate {item.amount} <ArrowRight size={14} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─────────────────────────────────── */}
      <section className="process-section">
        <div className="container">
          <motion.div className="section-head" {...fadeUp}>
            <span className="eyebrow">TRANSPARENCY</span>
            <h2>Where Your Money <span>Actually Goes</span></h2>
          </motion.div>

          <div className="process-grid">
            {[
              { n: "01", title: "You Donate Securely", body: "Your gift is processed through verified payment gateways with bank-grade encryption." },
              { n: "02", title: "We Deploy Funds", body: "100% of proceeds go to ground-level communities. Zero overhead diversions." },
              { n: "03", title: "You See Results", body: "Monthly impact reports land in your inbox — real photos, real stories, real numbers." },
            ].map((s, i) => (
              <motion.div key={s.n} className="process-card" {...stagger(i)}>
                <div className="process-num">{s.n}</div>
                <h4>{s.title}</h4>
                <p>{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIAL ──────────────────────────────────── */}
      <section className="testimonial-section">
        <div className="container">
          <motion.div className="testimonial-card" {...fadeUp}>
            <Quote size={52} className="quote-icon" />
            <blockquote>
              "Because of the Has Hunar Sikho Foundation, I completed my vocational training and now work as a certified technician.
              My family is finally stable. This foundation gave me my life back."
            </blockquote>
            <div className="t-author">
              <div className="t-avatar">RS</div>
              <div>
                <strong>Rahul Sharma</strong>
                <span>Beneficiary · Vocational Batch 2022</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── FINAL CTA ────────────────────────────────────── */}
      <section className="final-cta-section">
        <div className="cta-bg-gradient" />
        <div className="container">
          <motion.div className="final-cta-inner" {...fadeUp}>
            <span className="eyebrow light">MAKE A DIFFERENCE</span>
            <h2 className="cta-headline">Be the reason someone<br />gets an education</h2>
            <p className="cta-sub">Every contribution is a step toward a more equitable India. Join thousands of donors changing lives today.</p>
            <div className="cta-actions">
              <a href={donationUrl} target="_blank" rel="noopener noreferrer" className="btn-cta-primary">
                <Heart size={20} /> Donate Now
              </a>
              <Link href="/contact" className="btn-cta-secondary">
                Volunteer With Us
              </Link>
            </div>
            <div className="cta-trust">
              <span><ShieldCheck size={14} /> Secure & Encrypted</span>
              <span><CheckCircle2 size={14} /> 80G Tax Deductible</span>
              <span><Zap size={14} /> Instant Impact</span>
            </div>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        /* ── ROOT ──────────────────────────────────────── */
        .page-root { overflow-x: hidden; }

        /* ── HERO ─────────────────────────────────────── */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 90px;
        }
        .hero-media {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .hero-img {
          width: 100%; height: 100%;
          object-fit: cover;
          filter: brightness(0.55) saturate(0.9);
        }
        .hero-scrim {
          position: absolute; inset: 0;
          background: linear-gradient(
            105deg,
            rgba(4, 13, 30, 0.96) 0%,
            rgba(4, 13, 30, 0.85) 45%,
            rgba(4, 13, 30, 0.45) 100%
          );
        }
        .hero-layout {
          position: relative; z-index: 2;
          display: grid;
          grid-template-columns: 2.15fr 1fr;
          gap: 5rem;
          align-items: center;
          padding: 80px 24px;
        }
        .hero-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.15);
          color: #e2e8f0;
          font-size: 0.8rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 8px 18px;
          border-radius: 100px;
          margin-bottom: 2rem;
          backdrop-filter: blur(10px);
        }
        .live-dot {
          width: 7px; height: 7px;
          background: #f97316;
          border-radius: 50%;
          box-shadow: 0 0 0 3px rgba(249,115,22,0.3);
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%,100% { box-shadow: 0 0 0 3px rgba(249,115,22,0.3); }
          50% { box-shadow: 0 0 0 6px rgba(249,115,22,0.12); }
        }
        .hero-h1 {
          font-family: var(--font-outfit);
          font-size: clamp(3rem, 5.5vw, 5.5rem);
          font-weight: 800;
          line-height: 1.03;
          letter-spacing: -0.04em;
          color: #ffffff;
          margin-bottom: 1.75rem;
          max-width: 680px;
          text-shadow: 0 4px 24px rgba(0,0,0,0.5);
        }
        .h1-accent { color: #f97316; }
        .hero-sub {
          font-size: clamp(1.1rem, 1.6vw, 1.35rem);
          color: #cbd5e1;
          max-width: 520px;
          margin-bottom: 2.75rem;
          line-height: 1.65;
          font-weight: 400;
        }
        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 2.5rem;
        }
        .btn-hero-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem 2.25rem;
          background: #f97316;
          color: white;
          font-weight: 800;
          font-size: 1.05rem;
          border-radius: 100px;
          text-decoration: none;
          border: none;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
          box-shadow: 0 8px 32px rgba(249,115,22,0.5);
        }
        .btn-hero-primary:hover {
          background: #ea6c0a;
          transform: translateY(-3px) scale(1.03);
          box-shadow: 0 16px 40px rgba(249,115,22,0.6);
        }
        .btn-hero-secondary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem 2.25rem;
          background: transparent;
          color: white;
          font-weight: 700;
          font-size: 1.05rem;
          border-radius: 100px;
          text-decoration: none;
          border: 2px solid rgba(255,255,255,0.4);
          transition: all 0.35s ease;
          backdrop-filter: blur(6px);
        }
        .btn-hero-secondary:hover {
          background: rgba(255,255,255,0.12);
          border-color: rgba(255,255,255,0.8);
          transform: translateY(-2px);
        }
        .hero-trust {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
        }
        .hero-trust span {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.82rem;
          font-weight: 700;
          color: #94a3b8;
          letter-spacing: 0.02em;
        }
        .hero-right { display: flex; justify-content: center; }

        /* ── STATS STRIP ──────────────────────────────── */
        .stats-strip {
          padding: 0;
          margin-top: -2px;
          background: white;
          border-bottom: 1px solid #f1f5f9;
        }
        .stats-grid {
              border: 3px solid #f1f5f9;
    grid-template-columns: repeat(4, 1fr);
    padding: 10px;
    display: grid;
    margin: 10px;
    border-radius: 8px;
        }
        .stat-card {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding: 2.5rem 2rem;
          border-right: 1px solid #f1f5f9;
          border-bottom: 3px solid transparent;
          transition: border-color 0.3s ease;
        }
        .stat-card:hover { border-bottom-color: #0f766e; }
        .stat-icon {
          width: 52px; height: 52px;
          border-radius: 14px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          color: white;
        }
        .stat-icon.teal { background: #0f766e; }
        .stat-icon.orange { background: #f97316; }
        .stat-value { font-size: 2.25rem; font-weight: 900; color: #0f172a; font-family: var(--font-outfit); line-height: 1; }
        .stat-label { font-size: 0.8rem; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: 0.08em; margin-top: 4px; }

        /* ── STORY SECTION ────────────────────────────── */
        .story-section { padding: 140px 24px; background: #f8fafc; }
        .story-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 9rem;
          align-items: center;
        }
        .story-img-frame {
          position: relative;
          border-radius: 28px;
          overflow: visible;
        }
        .story-img {
          width: 100%;
          border-radius: 28px;
          box-shadow: 0 40px 80px -20px rgba(15,23,42,0.2);
          display: block;
        }
        .story-float-card {
          position: absolute;
          bottom: -24px;
          right: -24px;
          background: white;
          border-radius: 18px;
          padding: 1.25rem 1.5rem;
          box-shadow: 0 20px 40px rgba(15,23,42,0.12);
          display: flex;
          align-items: center;
          gap: 1rem;
          max-width: 260px;
          border: 1px solid #f1f5f9;
        }
        .float-icon { color: #f97316; flex-shrink: 0; }
        .story-float-card strong { display: block; font-size: 1.2rem; font-weight: 900; color: #0f172a; }
        .story-float-card span { font-size: 0.8rem; color: #64748b; line-height: 1.4; }
        .eyebrow {
          display: inline-block;
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #f97316;
          margin-bottom: 1.25rem;
        }
        .eyebrow.light { color: rgba(255,255,255,0.6); }
        .story-text-col h2 { margin-bottom: 1.5rem; }
        .story-text-col h2 span { color: #0f766e; }
        .story-lead {
          font-size: 1.15rem;
          color: #475569;
          line-height: 1.75;
          margin-bottom: 2.5rem;
        }
        .pain-list {
          list-style: none;
          margin-bottom: 3rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }
        .pain-list li {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          font-size: 1rem;
          color: #334155;
          font-weight: 500;
          line-height: 1.55;
        }
        .check-icon { color: #0f766e; flex-shrink: 0; margin-top: 2px; }
        .btn-teal {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: #0f766e;
          color: white;
          padding: 1rem 2rem;
          border-radius: 100px;
          font-weight: 700;
          font-size: 1rem;
          text-decoration: none;
          transition: all 0.35s ease;
          box-shadow: 0 8px 24px rgba(15,118,110,0.3);
        }
        .btn-teal:hover {
          background: #0d5e57;
          transform: translateY(-3px);
          box-shadow: 0 16px 32px rgba(15,118,110,0.4);
        }

        /* ── CAMPAIGNS ────────────────────────────────── */
        .campaigns-section { padding: 140px 24px; background: white; }
        .section-head { text-align: center; margin-bottom: 5rem; }
        .section-head h2 span { color: #0f766e; }
        .section-sub { max-width: 600px; margin: 1rem auto 0; font-size: 1.1rem; color: #64748b; }
        .campaign-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2.5rem;
          margin-bottom: 4rem;
        }
        .campaigns-cta { text-align: center; }
        .btn-outline-teal {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          border: 2px solid #0f766e;
          color: #0f766e;
          padding: 0.9rem 2rem;
          border-radius: 100px;
          font-weight: 700;
          font-size: 1rem;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        .btn-outline-teal:hover {
          background: #0f766e;
          color: white;
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(15,118,110,0.25);
        }

        /* ── IMPACT LADDER ────────────────────────────── */
        .impact-section {
          padding: 140px 24px;
          background: linear-gradient(160deg, #f0fdfa 0%, #f8fafc 100%);
        }
        .impact-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2.5rem;
        }
        .impact-card {
          background: white;
          border-radius: 24px;
          padding: 2.5rem;
          text-align: center;
          box-shadow: 0 4px 24px rgba(15,23,42,0.06);
          border: 1px solid #e2e8f0;
          transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .impact-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 24px 60px rgba(15,23,42,0.12);
          border-color: #0f766e;
        }
        .impact-amount {
          font-size: 2.5rem;
          font-weight: 900;
          color: #0f766e;
          font-family: var(--font-outfit);
          margin-bottom: 1.25rem;
        }
        .impact-icon-wrap {
          width: 64px; height: 64px;
          background: #f0fdfa;
          border-radius: 16px;
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 1.25rem;
          color: #0f766e;
        }
        .impact-label {
          font-size: 1.2rem;
          font-weight: 800;
          color: #0f172a;
          margin-bottom: 0.5rem;
        }
        .impact-desc { font-size: 0.9rem; color: #64748b; margin-bottom: 2rem; line-height: 1.5; }
        .impact-cta {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: #0f766e;
          color: white;
          padding: 0.65rem 1.5rem;
          border-radius: 100px;
          font-size: 0.85rem;
          font-weight: 700;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        .impact-cta:hover { background: #0d5e57; }

        /* ── PROCESS ──────────────────────────────────── */
        .process-section {
          padding: 140px 24px;
          background: #0f172a;
        }
        .process-section .section-head h2 { color: white; }
        .process-section .section-head h2 span { color: #f97316; }
        .process-section .eyebrow { color: rgba(249,115,22,0.8); }
        .process-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 3rem;
        }
        .process-card {
          padding: 2.5rem;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 24px;
          transition: all 0.35s ease;
        }
        .process-card:hover {
          background: rgba(255,255,255,0.07);
          border-color: rgba(249,115,22,0.3);
          transform: translateY(-6px);
        }
        .process-num {
          font-size: 3.5rem;
          font-weight: 900;
          color: rgba(249,115,22,0.25);
          font-family: var(--font-outfit);
          line-height: 1;
          margin-bottom: 1.5rem;
        }
        .process-card h4 {
          font-size: 1.3rem;
          font-weight: 800;
          color: white;
          margin-bottom: 1rem;
        }
        .process-card p { color: #94a3b8; font-size: 1rem; line-height: 1.7; }

        /* ── TESTIMONIAL ──────────────────────────────── */
        .testimonial-section {
          padding: 140px 24px;
          background: #f8fafc;
        }
        .testimonial-card {
          max-width: 860px;
          margin: 0 auto;
          background: white;
          border-radius: 32px;
          padding: 5rem;
          box-shadow: 0 24px 80px rgba(15,23,42,0.08);
          border: 1px solid #e2e8f0;
          text-align: center;
        }
        .quote-icon { color: #0f766e; opacity: 0.15; margin-bottom: 2rem; }
        blockquote {
          font-family: var(--font-outfit);
          font-size: clamp(1.25rem, 2.5vw, 1.75rem);
          font-weight: 700;
          color: #1e293b;
          line-height: 1.45;
          margin: 0 0 3rem;
        }
        .t-author { display: flex; align-items: center; justify-content: center; gap: 1.25rem; }
        .t-avatar {
          width: 56px; height: 56px;
          background: #f97316;
          color: white;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-weight: 800;
          font-size: 1.1rem;
        }
        .t-author strong { display: block; font-size: 1rem; color: #0f172a; font-weight: 800; }
        .t-author span { font-size: 0.85rem; color: #64748b; }

        /* ── FINAL CTA ────────────────────────────────── */
        .final-cta-section {
          position: relative;
          padding: 160px 24px;
          background: linear-gradient(135deg, #0f766e 0%, #0a4a45 60%, #0f172a 100%);
          overflow: hidden;
        }
        .cta-bg-gradient {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 20% 50%, rgba(249,115,22,0.12) 0%, transparent 60%),
            radial-gradient(circle at 80% 20%, rgba(15,118,110,0.2) 0%, transparent 50%);
        }
        .final-cta-inner {
          position: relative;
          z-index: 1;
          text-align: center;
          max-width: 760px;
          margin: 0 auto;
        }
        .cta-headline {
          font-size: clamp(2.25rem, 5vw, 4rem);
          font-weight: 800;
          color: white;
          line-height: 1.1;
          margin: 1rem 0 1.5rem;
          letter-spacing: -0.03em;
        }
        .cta-sub {
          font-size: 1.2rem;
          color: rgba(255,255,255,0.7);
          margin-bottom: 3rem;
          line-height: 1.65;
        }
        .cta-actions { display: flex; justify-content: center; gap: 1.25rem; flex-wrap: wrap; margin-bottom: 2.5rem; }
        .btn-cta-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          background: #f97316;
          color: white;
          padding: 1.1rem 2.5rem;
          border-radius: 100px;
          font-weight: 800;
          font-size: 1.1rem;
          text-decoration: none;
          transition: all 0.4s ease;
          box-shadow: 0 8px 32px rgba(249,115,22,0.45);
        }
        .btn-cta-primary:hover {
          transform: translateY(-4px) scale(1.03);
          box-shadow: 0 20px 48px rgba(249,115,22,0.6);
        }
        .btn-cta-secondary {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          background: rgba(255,255,255,0.1);
          color: white;
          padding: 1.1rem 2.5rem;
          border-radius: 100px;
          font-weight: 700;
          font-size: 1.1rem;
          text-decoration: none;
          border: 2px solid rgba(255,255,255,0.3);
          transition: all 0.35s ease;
          backdrop-filter: blur(8px);
        }
        .btn-cta-secondary:hover {
          background: rgba(255,255,255,0.18);
          border-color: rgba(255,255,255,0.7);
          transform: translateY(-3px);
        }
        .cta-trust {
          display: flex;
          justify-content: center;
          gap: 2rem;
          flex-wrap: wrap;
        }
        .cta-trust span {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.82rem;
          color: rgba(255,255,255,0.55);
          font-weight: 600;
        }

        /* ── RESPONSIVE ───────────────────────────────── */
        @media (max-width: 1100px) {
          .hero-layout { grid-template-columns: 1fr; gap: 4rem; padding: 100px 24px 80px; }
          .hero-h1 { font-size: clamp(2.75rem, 6vw, 4.5rem); max-width: 100%; }
          .hero-sub { max-width: 100%; }
          .hero-right { display: none; }
          .hero-actions { justify-content: flex-start; }
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
          .story-layout { grid-template-columns: 1fr; gap: 5rem; }
          .campaign-grid { grid-template-columns: 1fr 1fr; }
          .impact-grid { grid-template-columns: 1fr 1fr; }
          .process-grid { grid-template-columns: 1fr; max-width: 600px; margin: 0 auto; }
        }

        @media (max-width: 768px) {
          .stats-grid { grid-template-columns: 1fr 1fr; }
          .campaign-grid, .impact-grid { grid-template-columns: 1fr; }
          .testimonial-card { padding: 3rem 2rem; }
          .cta-actions { flex-direction: column; align-items: center; }
          .story-float-card { display: none; }
          .hero-actions { flex-direction: column; align-items: flex-start; }
          .hero-trust { flex-direction: column; gap: 0.75rem; }
        }

        @media (max-width: 480px) {
          .stats-grid { grid-template-columns: 1fr; border-left: none; }
          .stat-card { border: none; border-bottom: 1px solid #f1f5f9; }
          .hero-h1 { font-size: 2.5rem; }
        }
      `}</style>
    </div>
  );
}
