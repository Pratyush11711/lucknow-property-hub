import React from 'react';
import { Link } from 'react-router-dom';

export default function Terms() {
  return (
    <div className="terms-page page-offset">
      <section className="page-banner">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--accent-secondary)' }}>Terms & Conditions</span>
          </div>
          <h1 style={{ marginTop: '0.8rem' }}>Terms & Conditions</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Please read these terms carefully before using our services.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="terms-content reveal visible">
            <p className="terms-intro">
              Welcome to <strong>Lucknow Property Hub</strong> (lucknowpropertyhub.com). By accessing or using our website, services, or attending our events, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our services.
            </p>
            <p className="terms-meta">Last updated: August 2025</p>

            <div className="terms-section">
              <h2>1. Scope of Services</h2>
              <p>Lucknow Property Hub is a boutique real estate consultancy based in Lucknow, Uttar Pradesh. We provide advisory services for:</p>
              <ul>
                <li>Residential property purchase and sale (flats, villas, plots)</li>
                <li>Commercial property transactions (retail, office, warehouse)</li>
                <li>Rental and lease arrangements (residential & commercial)</li>
                <li>Legal title verification, due diligence, and documentation support</li>
                <li>Bank loan facilitation and registry assistance</li>
                <li>Real estate events, market briefings, and property insights via our blog</li>
              </ul>
              <p>We are not a property developer, builder, or government authority. We act as an intermediary consultant connecting buyers, sellers, landlords, and tenants.</p>
            </div>

            <div className="terms-section">
              <h2>2. Property Listings & Information</h2>
              <p>All property listings on our platform are sourced from verified owners, developers, or authorized agents. While we perform title verification and due diligence before listing, we do not guarantee:</p>
              <ul>
                <li>Accuracy of property dimensions, amenities, or specifications provided by third parties</li>
                <li>Future appreciation, rental yield, or investment returns</li>
                <li>Availability of properties at the time of inquiry (listings may be sold/leased)</li>
              </ul>
              <p>Users are advised to conduct independent verification and site visits before making any financial commitment.</p>
            </div>

            <div className="terms-section">
              <h2>3. User Responsibilities</h2>
              <p>By using our services, you agree to:</p>
              <ul>
                <li>Provide accurate, complete, and current information in all inquiries and forms</li>
                <li>Not misuse contact details of listed property owners or other users</li>
                <li>Not reproduce, scrape, or redistribute our listings without written permission</li>
                <li>Comply with all applicable laws, including RERA, stamp duty, and registration regulations</li>
                <li>Engage in good faith negotiations and not waste consultant time with frivolous inquiries</li>
              </ul>
            </div>

            <div className="terms-section">
              <h2>4. Consultation & Advisory Fees</h2>
              <p>Our initial consultation is complimentary. Success-based advisory fees apply upon transaction completion and are disclosed transparently in writing before engagement. Fees vary by transaction type (sale, purchase, lease, commercial) and are typically a percentage of the deal value or a fixed retainer. No hidden charges.</p>
            </div>

            <div className="terms-section">
              <h2>5. Events & Blog Content</h2>
              <p>We organise real estate events exclusively in Lucknow. Event registrations are subject to capacity limits and may require pre-approval. Blog articles and market insights are for informational purposes only and do not constitute legal, financial, or investment advice. Always consult qualified professionals for your specific situation.</p>
            </div>

            <div className="terms-section">
              <h2>6. Privacy & Data Protection</h2>
              <p>We collect personal information (name, phone, email, property preferences) solely to serve your real estate needs. We do not sell your data to third parties. Data may be shared with verified property owners, legal partners, or banks only with your consent. You may request data deletion at any time by contacting us.</p>
            </div>

            <div className="terms-section">
              <h2>7. Limitation of Liability</h2>
              <p>Lucknow Property Hub and its advisors are not liable for:</p>
              <ul>
                <li>Decisions made based on our listings, blog content, or verbal advice</li>
                <li>Transaction disputes, title defects, or encumbrances discovered post-purchase</li>
                <li>Delays or denials in bank loans, registry, or government approvals</li>
                <li>Force majeure events (natural disasters, policy changes, court orders)</li>
              </ul>
              <p>Our total liability shall not exceed the fees paid for the specific advisory engagement.</p>
            </div>

            <div className="terms-section">
              <h2>8. Intellectual Property</h2>
              <p>All content on lucknowpropertyhub.com — including logos, branding, property photos, blog articles, market reports, and event materials — is owned by Lucknow Property Hub or licensed for our use. Unauthorized commercial use is prohibited.</p>
            </div>

            <div className="terms-section">
              <h2>9. Governing Law & Jurisdiction</h2>
              <p>These terms are governed by the laws of India. Any disputes arising from our services shall be subject to the exclusive jurisdiction of courts in <strong>Lucknow, Uttar Pradesh</strong>.</p>
            </div>

            <div className="terms-section">
              <h2>10. Changes to Terms</h2>
              <p>We may update these terms periodically. Continued use of our services after changes constitutes acceptance. Material changes will be communicated via email or website notice.</p>
            </div>

            <div className="terms-section">
              <h2>11. Contact Us</h2>
              <p>For questions about these terms or our services:</p>
              <p>
                <strong>Lucknow Property Hub</strong><br />
                Guru Govind Singh Marg, near Hotel G3, opposite Afridi Plaza,<br />
                Lalkuan, Lucknow, Uttar Pradesh 226001<br />
                Phone: <a href="tel:08081933933">080819 33933</a><br />
                Email: <a href="mailto:info@lucknowpropertyhub.com">info@lucknowpropertyhub.com</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}