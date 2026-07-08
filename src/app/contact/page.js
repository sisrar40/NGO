"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Heart, Send } from 'lucide-react';

export default function Contact() {
  const fadeUp = {
    initial: { opacity: 0, translateY: 30 },
    whileInView: { opacity: 1, translateY: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  return (
    <div className="contact-page">
      <section className="page-header-premium">
        <div className="container">
          <motion.div {...fadeUp}>
            <span className="section-subtitle">CONNECT WITH US</span>
            <h1>Get in <span>Touch</span></h1>
            <p>Have questions about our initiatives or want to partner with us? We're here to listen and collaborate.</p>
          </motion.div>
        </div>
      </section>

      <section className="contact-content">
        <div className="container grid-2">
          <motion.div 
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="info-card glass-card">
              <h3>Contact Details</h3>
              <div className="info-item">
                <div className="icon-badge teal"><MapPin size={20} /></div>
                <div>
                  <strong>Our Office</strong>
                  <p>123, Hunar Plaza, New Delhi, India - 110001</p>
                </div>
              </div>
              <div className="info-item">
                <div className="icon-badge orange"><Mail size={20} /></div>
                <div>
                  <strong>Email Support</strong>
                  <p>info@hashunarsikho.org</p>
                </div>
              </div>
              <div className="info-item">
                <div className="icon-badge teal"><Phone size={20} /></div>
                <div>
                  <strong>Phone Number</strong>
                  <p>+91 99999 00000</p>
                </div>
              </div>
            </div>

            <div className="volunteer-promo glass-card">
              <Heart className="heart-icon" size={32} />
              <h4>Join our mission</h4>
              <p>We are always looking for passionate volunteers to join our ground teams. Start your journey today.</p>
              <button className="btn btn-outline">Apply to Volunteer</button>
            </div>
          </motion.div>

          <motion.div 
            className="contact-form-wrapper glass-card"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-subtitle">DIRECT MESSAGE</span>
            <h3>Send a Message</h3>
            <form action="https://formspree.io/f/placeholder" method="POST">
              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" name="name" placeholder="John Doe" required />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" name="email" placeholder="john@example.com" required />
                </div>
              </div>
              <div className="form-group">
                <label>Subject</label>
                <select name="subject" required>
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Donation Question">Donation Question</option>
                  <option value="Volunteer Opportunity">Volunteer Opportunity</option>
                  <option value="Media/Press">Media/Press</option>
                </select>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea name="message" rows="5" placeholder="How can we help you?" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-large">
                <Send size={18} />
                Send Message
              </button>
            </form>
          </motion.div>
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

        .contact-content { padding-bottom: 140px; }
        .grid-2 { display: grid; grid-template-columns: 1fr 1.5fr; gap: 5rem; margin-top: 2rem; }

        .info-card { padding: 3rem !important; margin-bottom: 2rem; }
        .info-card h3 { font-size: 1.75rem; margin-bottom: 2.5rem; color: var(--slate-900); }
        
        .info-item { display: flex; gap: 1.5rem; margin-bottom: 2.5rem; }
        .icon-badge {
          width: 48px; height: 48px; border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          color: white; flex-shrink: 0;
        }
        .icon-badge.teal { background: var(--primary); }
        .icon-badge.orange { background: var(--secondary); }

        .info-item strong { display: block; font-size: 1rem; color: var(--slate-900); font-weight: 800; margin-bottom: 4px; }
        .info-item p { font-size: 0.95rem; color: var(--slate-500); line-height: 1.5; }

        .volunteer-promo { padding: 3rem !important; text-align: center; }
        .heart-icon { color: var(--secondary); margin-bottom: 1.5rem; }
        .volunteer-promo h4 { font-size: 1.5rem; margin-bottom: 1rem; color: var(--slate-900); }
        .volunteer-promo p { font-size: 0.95rem; color: var(--slate-500); margin-bottom: 2rem; line-height: 1.6; }

        .contact-form-wrapper { padding: 4rem !important; }
        .contact-form-wrapper h3 { font-size: 2rem; margin-bottom: 2.5rem; color: var(--slate-900); }

        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; }
        .form-group { margin-bottom: 1.5rem; }
        .form-group label { display: block; font-weight: 800; font-size: 0.85rem; color: var(--slate-700); text-transform: uppercase; margin-bottom: 0.75rem; letter-spacing: 0.5px; }
        
        input, select, textarea {
          width: 100%; padding: 1rem; border: 1px solid var(--slate-200);
          border-radius: 12px; font-size: 1rem; transition: all 0.3s ease;
          background: var(--slate-50);
        }

        input:focus, select:focus, textarea:focus {
          outline: none; border-color: var(--primary); background: white;
          box-shadow: 0 0 0 4px var(--primary-light);
        }

        .btn-large { width: 100%; padding: 1.25rem !important; font-size: 1.1rem !important; display: flex; gap: 0.75rem; }

        @media (max-width: 1024px) {
          .grid-2 { grid-template-columns: 1fr; gap: 4rem; }
          .contact-form-wrapper { padding: 3rem 2rem !important; }
        }

        @media (max-width: 640px) {
          .form-grid { grid-template-columns: 1fr; }
          .page-header-premium { padding-top: 160px; }
          h1 { font-size: 2.5rem; }
        }
      `}</style>
    </div>
  );
}
