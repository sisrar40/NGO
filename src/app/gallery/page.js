"use client";
import React from 'react';
import { motion } from 'framer-motion';

export default function Gallery() {
  const images = [
    { src: "/premium-classroom.png", title: "Smart Classrooms" },
    { src: "/campaign-books.png", title: "Learning Material" },
    { src: "/premium-hero.png", title: "Impact Stories" },
    { src: "/hero-education.png", title: "Community Support" },
    { src: "/campaign-dropout.png", title: "Vocational Skills" },
    { src: "/about-mission.png", title: "Vision Workshops" },
  ];

  const fadeUp = {
    initial: { opacity: 0, translateY: 30 },
    whileInView: { opacity: 1, translateY: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  return (
    <div className="gallery-page">
      <section className="page-header-premium">
        <div className="container">
          <motion.div {...fadeUp}>
            <span className="section-subtitle">VISUAL IMPACT</span>
            <h1>Moments of <span>Change</span></h1>
            <p>Transparency through action. A glimpse into our daily transformation of lives across rural communities.</p>
          </motion.div>
        </div>
      </section>

      <section className="gallery-grid-section">
        <div className="container">
          <div className="gallery-grid">
            {images.map((img, index) => (
              <motion.div 
                key={index} 
                className="gallery-item glass-card"
                {...fadeUp}
                transition={{ delay: index * 0.1, duration: 0.8 }}
              >
                <div className="img-wrapper">
                  <img src={img.src} alt={img.title} />
                  <div className="img-overlay">
                    <span>View Story</span>
                  </div>
                </div>
                <div className="gallery-caption">
                  <h4>{img.title}</h4>
                </div>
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
        .page-header-premium p { max-width: 600px; margin: 0 auto; font-size: 1.25rem; }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 3rem;
          margin-top: 2rem;
        }

        .gallery-item {
          padding: 1rem !important;
          cursor: pointer;
        }

        .img-wrapper {
          width: 100%;
          height: 320px;
          border-radius: 20px;
          overflow: hidden;
          position: relative;
        }

        .img-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s cubic-bezier(0.165, 0.84, 0.44, 1);
        }

        .img-overlay {
          position: absolute;
          inset: 0;
          background: rgba(13, 148, 136, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .img-overlay span {
          color: white;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 0.8rem;
          border: 1px solid white;
          padding: 8px 16px;
          border-radius: 50px;
        }

        .gallery-item:hover .img-wrapper img {
          transform: scale(1.1);
        }

        .gallery-item:hover .img-overlay {
          opacity: 1;
        }

        .gallery-caption {
          padding: 1.5rem 0.5rem 0.5rem;
          text-align: center;
        }

        .gallery-caption h4 {
          margin: 0;
          font-size: 1.1rem;
          color: var(--slate-800);
          font-weight: 800;
        }

        @media (max-width: 1024px) {
          .gallery-grid { grid-template-columns: repeat(2, 1fr); gap: 2rem; }
        }

        @media (max-width: 640px) {
          .gallery-grid { grid-template-columns: 1fr; }
          .page-header-premium { padding-top: 160px; }
          h1 { font-size: 2.5rem; }
        }
      `}</style>
    </div>
  );
}
