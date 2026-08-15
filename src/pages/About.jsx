import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  const team = [
    {
      initials: "RV",
      name: "Radha Verma",
      role: "Founder & Senior Consultant",
      bio: "With over 15 years of active market experience, Radha guides residential luxury acquisitions in Gomti Nagar and Sushant Golf City."
    },
    {
      initials: "PS",
      name: "Priyanshu Singh",
      role: "Commercial Relations Expert",
      bio: "Priyanshu specializes in high-yield retail listings, corporate office spaces, and commercial leases in Hazratganj."
    },
    {
      initials: "SK",
      name: "Soniya Kapoor",
      role: "Title & Compliance Lead",
      bio: "Soniya manages all legal verification processes, title checkups, bank loan facilitation, and registry compliance."
    }
  ];

  const whyChooseUs = [
    {
      title: "Direct, Verified Listings",
      description: "We bypass traditional broker loops. Every property is title-verified before listing — no markups, no hidden encumbrances."
    },
    {
      title: "Local Expertise Since 2011",
      description: "15+ years navigating Lucknow's micro-markets: Gomti Nagar, Hazratganj, Sushant Golf City, Lalkuan, and emerging corridors."
    },
    {
      title: "End-to-End Legal Support",
      description: "In-house compliance lead handles title checkups, bank loan facilitation, registry, and mutation — all under one roof."
    },
    {
      title: "Client-Centric Approach",
      description: "Women-owned, LGBTQ+ friendly consultancy. We respect your timeline, budget, and unique requirements — no pressure selling."
    },
    {
      title: "Real Estate Events & Insights",
      description: "We organise exclusive Lucknow-only property events, market briefings, and publish weekly blog insights on buying, selling, and renting."
    },
    {
      title: "4.7★ Trusted by 123+ Clients",
      description: "Proven track record with 1,200+ clients guided across residential, commercial, and lease transactions."
    }
  ];

  return (
    <div className="about-page page-offset">
      {/* Page Banner */}
      <section className="page-banner">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--accent-secondary)' }}>About</span>
          </div>
          <h1 style={{ marginTop: '0.8rem' }}>About Our Consultancy</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Unwavering integrity, local expertise, and a trust-first consulting method.</p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="section" style={{ paddingBottom: '2rem' }}>
        <div className="container grid-2">
          <div className="about-visual reveal visible">
            <div className="about-img-frame" style={{ height: '420px' }}>
              <img src="/images/about_interior.jpg" alt="Minimalist premium interior design" />
            </div>
          </div>
          
          <div className="about-story reveal visible">
            <span className="section-tag">Integrity First</span>
            <h2>Lucknow's Boutique Real Estate Advisors</h2>
            <p>
              Founded in 2011, Lucknow Property Hub has served as a specialized boutique consultancy with a simple core philosophy: **absolute transparency**. We bypass traditional real estate markups and broker loops, focusing instead on high-end direct consulting.
            </p>
            <p>
              Every residential flat, commercial retail showroom, or secondary plot on our list is fully verified for legal title status before being recommended. This diligence ensures 100% dispute-free transfers and has earned us a **4.7★ Google Rating based on 123 reviews**.
            </p>
            
            <h4 style={{ color: 'var(--accent-primary)', fontSize: '1.25rem', marginTop: '1rem' }}>Inclusivity & Values</h4>
            <p>
              As a **women-owned business** and an **LGBTQ+ friendly Space**, we are dedicated to providing a safe, supportive, and inclusive environment. We understand that finding your next space is deeply personal, and we respect your unique choices and timeline.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section why-choose-us" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="container">
          <div className="services-header reveal visible" style={{ marginBottom: '3rem' }}>
            <span className="section-tag">Why Us</span>
            <h2>Why Lucknow Property Hub?</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
              We understand client choice in Lucknow — Rental, Sale, and Commercial. Lucknow Property Hub is the simple, transparent way to search for property. Our blog provides latest advice on buying, selling, renting, and market insights.
            </p>
          </div>

          <div className="why-grid reveal visible">
            {whyChooseUs.map((item, idx) => (
              <div key={idx} className="why-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="container reveal visible" style={{ margin: '4rem auto' }}>
        <div className="stats-strip">
          <div className="container stats-grid">
            <div className="stat-item">
              <div className="stat-number">4.7★</div>
              <div className="stat-label">Google Rating</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">123+</div>
              <div className="stat-label">Customer Reviews</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1.2k+</div>
              <div className="stat-label">Clients Guided</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">15+</div>
              <div className="stat-label">Active Years</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)', padding: '6rem 0' }}>
        <div className="container">
          <div className="services-header reveal visible" style={{ marginBottom: '3rem' }}>
            <span className="section-tag">Our Advisors</span>
            <h2>The Consulting Team</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '550px', margin: '0 auto', textAlign: 'center' }}>
              Professional guides with deep local network ties, legal title experience, and commercial negotiation skills.
            </p>
          </div>

          <div className="team-grid reveal visible">
            {team.map((member, idx) => (
              <div key={idx} className="agent-card">
                <div className="agent-img-placeholder">
                  {member.initials}
                </div>
                <div className="agent-info">
                  <span className="agent-role">{member.role}</span>
                  <h3>{member.name}</h3>
                  <p className="agent-bio">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location / Map Section */}
      <section className="section contact" id="location-details">
        <div className="container grid-2">
          
          <div className="contact-info reveal visible">
            <span className="section-tag">Headquarters</span>
            <h2>Our Lalkuan Offices</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              Lucknow Property Hub is strategically located near the Lalkuan intersection, placing us in close reach of both historical Hazratganj and growth corridors in Gomti Nagar.
            </p>
            <p style={{ color: 'var(--text-secondary)', marginTop: '-0.5rem' }}>
              Our offices feature private consulting suites where buyers, sellers, and corporate lease partners can sit together and review paperwork direct negotiations.
            </p>

            <div className="contact-details-list" style={{ marginTop: '1rem' }}>
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                </div>
                <div className="contact-detail-text">
                  <h4>Exact Office Address</h4>
                  <p>Guru Govind Singh Marg, near Hotel G3, opposite Afridi Plaza, Lalkuan, Lucknow, Uttar Pradesh 226001</p>
                </div>
              </div>
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                </div>
                <div className="contact-detail-text">
                  <h4>Working Hours</h4>
                  <p>Open daily from 10:00 AM to 9:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="reveal visible">
            <div className="map-placeholder" style={{ height: '360px' }}>
              <iframe 
                src="https://maps.google.com/maps?q=Lucknow%20Property%20Hub,%20Lalkuan,%20Lucknow&t=&z=16&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                title="Lucknow Property Hub Location Map"
              ></iframe>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
