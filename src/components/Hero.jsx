import React from 'react';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container grid-2">
        <div className="hero-content reveal visible">
          <div className="badge-wrapper">
            <div className="rating-badge">
              <span>4.7</span>
              <span className="rating-stars">★★★★★</span>
            </div>
            <span className="rating-count">(123 Google Reviews)</span>
          </div>
          <h1>Lucknow's Trusted Property Partner</h1>
          <p className="hero-subtitle">
            With absolute transparency, deep local market expertise, and an unwavering commitment to integrity, we help you find, sell, and lease premium spaces across Lucknow hassle-free.
          </p>
          <div className="hero-actions">
            <a href="tel:08081933933" className="btn btn-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              Call 080819 33933
            </a>
            <a href="#about" className="btn btn-outline">Explore More</a>
          </div>
        </div>
        
        <div className="hero-image-container reveal visible">
          <img src="/images/hero_property.jpg" alt="Premium residential architecture in Lucknow" loading="eager" />
          <div className="hero-floating-card">
            <h4>Bespoke Living</h4>
            <p>Curated residences with clean legal titles in Gomti Nagar, Hazratganj, and beyond.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
