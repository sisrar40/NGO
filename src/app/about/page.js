"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Shield, Users, Award, Heart } from 'lucide-react';

export default function About() {
  const fadeUp = {
    initial: { opacity: 0, translateY: 30 },
    whileInView: { opacity: 1, translateY: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  return (
    <div className="about-page">
      {/* Premium Header */}
      <section className="page-header-premium">
        <div className="container">
          <motion.div {...fadeUp}>
            <span className="section-subtitle">OUR STORY</span>
            <h1>Empowering Through <span>Education</span></h1>
            <p>HUNAR SIKHO FOUNDATION is a mission-driven organization committed to creating sustainable impact through knowledge and vocational growth.</p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision - Refined Cards */}
      <section className="mission-vision">
        <div className="container grid-2">
          <motion.div className="text-content" {...fadeUp}>
            <div className="vision-card glass-card">
              <div className="icon-badge teal"><Target size={24} /></div>
              <h3>Our Mission</h3>
              <p>To provide sustainable education and vocational training to underprivileged youth, enabling them to lead a life of dignity and self-reliance.</p>
            </div>
            <div className="vision-card glass-card">
              <div className="icon-badge orange"><Eye size={24} /></div>
              <h3>Our Vision</h3>
              <p>A society where every child, regardless of background, has access to quality education and the opportunity to realize their full potential.</p>
            </div>
          </motion.div>

          <motion.div className="image-content" {...fadeUp}>
            <div className="image-stack-premium">
              <img src="/about-mission.png" alt="Mission and Vision" className="main-img" />
              <div className="impact-tag glass-card">
                <strong>10+ Years</strong>
                <span>Of Community Service</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values - Modern Grid */}
      <section className="values-premium bg-subtle">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-subtitle">OUR VALUES</span>
            <h2>Principles That <span>Drive Us</span></h2>
          </div>

          <div className="values-grid">
            {[
              { icon: <Shield size={24} />, title: 'Integrity', desc: 'Absolute honesty and transparency in our operations.' },
              { icon: <Heart size={24} />, title: 'Empathy', desc: 'Listening to the communities we serve and building human-centric solutions.' },
              { icon: <Award size={24} />, title: 'Excellence', desc: 'Striving for the highest quality in our educational programs.' },
              { icon: <Users size={24} />, title: 'Collaboration', desc: 'The power of partnership with donors and global volunteers.' }
            ].map((value, i) => (
              <motion.div
                key={i}
                className="value-card glass-card"
                {...fadeUp}
                transition={{ delay: i * 0.1, duration: 0.8 }}
              >
                <div className="v-icon">{value.icon}</div>
                <h4>{value.title}</h4>
                <p>{value.desc}</p>
              </motion.div>
            ))}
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
        .page-header-premium p { max-width: 800px; margin: 0 auto; font-size: 1.25rem; }

        .mission-vision { padding-bottom: 140px; }
        .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8rem; align-items: center; }
        
        .vision-card { margin-bottom: 2.5rem; padding: 3rem !important; position: relative; }
        .icon-badge { 
          width: 50px; height: 50px; border-radius: 14px; 
          display: flex; align-items: center; justify-content: center; 
          color: white; margin-bottom: 1.5rem; 
        }
        .icon-badge.teal { background: var(--primary); }
        .icon-badge.orange { background: var(--secondary); }
        
        .image-stack-premium { position: relative; }
        .main-img { border-radius: 40px; width: 100%; box-shadow: var(--shadow-xl); }
        .impact-tag { 
          position: absolute; top: -2rem; right: -2rem; 
          padding: 1.5rem 2rem !important; 
        }
        .impact-tag strong { display: block; font-size: 1.5rem; color: var(--primary); }
        .impact-tag span { font-size: 0.85rem; color: var(--slate-500); font-weight: 700; text-transform: uppercase; }

        .values-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem; margin-top: 4rem; }
        .value-card { text-align: center; padding: 2.5rem !important; }
        .v-icon { color: var(--primary); margin-bottom: 1.5rem; display: flex; justify-content: center; opacity: 0.8; }
        .value-card h4 { font-size: 1.25rem; margin-bottom: 1rem; color: var(--slate-900); font-weight: 800; }
        .value-card p { font-size: 0.95rem; line-height: 1.6; }

        @media (max-width: 1024px) {
          .grid-2 { grid-template-columns: 1fr; gap: 4rem; }
          .values-grid { grid-template-columns: repeat(2, 1fr); }
          .impact-tag { right: 0; bottom: -2rem; top: auto; }
        }

        @media (max-width: 640px) {
          .values-grid { grid-template-columns: 1fr; }
          .page-header-premium { padding-top: 160px; }
          h1 { font-size: 2.5rem; }
        }
      `}</style>
    </div>
  );
}
