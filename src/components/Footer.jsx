import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="logo">
            <div className="logo-monogram">LPH</div>
            <span>Lucknow Property Hub</span>
          </Link>
          <p className="footer-brand-desc">
            A premium, boutique real estate consultancy in Lucknow. Offering verified property options, clear legal titles, and absolute transparency in every transaction.
          </p>
          <div className="footer-badges">
            <div className="identity-badge" style={{ borderColor: 'rgba(250, 248, 245, 0.1)', color: 'rgba(250, 248, 245, 0.8)' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <circle cx="12" cy="8" r="5"></circle>
                <path d="M12 13v9M9 19h6"></path>
              </svg>
              <span>Women-Owned</span>
            </div>
            <div className="identity-badge" style={{ borderColor: 'rgba(250, 248, 245, 0.1)', color: 'rgba(250, 248, 245, 0.8)' }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              <span>LGBTQ+ Friendly</span>
            </div>
          </div>
        </div>

        <div className="footer-col">
          <h4>Navigation</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/properties">Properties</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/terms">Terms & Conditions</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Our Services</h4>
          <ul className="footer-links">
            <li><Link to="/properties?type=Buy">Property Buying</Link></li>
            <li><Link to="/properties?type=Resale">Property Resale</Link></li>
            <li><Link to="/properties?type=Rent">Lease & Rent</Link></li>
            <li><Link to="/properties?type=Commercial">Commercial Listings</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Get in Touch</h4>
          <div className="footer-info">
            <p>Guru Govind Singh Marg, near Hotel G3, Lalkuan, Lucknow, UP 226001</p>
            <p style={{ marginTop: '0.5rem' }}>
              Phone: <a href="tel:08081933933" style={{ color: 'var(--accent-gold)' }}>080819 33933</a>
            </p>
            <p style={{ marginTop: '0.5rem' }}>
              Hours: 10:00 AM - 9:00 PM Daily
            </p>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <span className="copyright">
          © {new Date().getFullYear()} Lucknow Property Hub. All Rights Reserved. Designed for premium consultations.
        </span>
        <div className="social-links">
          <a href="#" className="social-icon" aria-label="Facebook">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
          </a>
          <a href="#" className="social-icon" aria-label="Instagram">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </a>
          <a href="#" className="social-icon" aria-label="Twitter">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
