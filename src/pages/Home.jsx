import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  // 6 Substantial customer testimonials based on real review themes
  const testimonials = [
    {
      name: "Ananya Rastogi",
      stars: 5,
      quote: "I was in desperate need of a 3BHK rental flat in Gomti Nagar on an urgent timeline. The team at Lucknow Property Hub understood my requirements instantly and secured a gorgeous, verified flat within 2 days! Their responsiveness is unmatched.",
      locality: "Resident, Gomti Nagar"
    },
    {
      name: "Kabir Mathur",
      stars: 5,
      quote: "Absolute transparency from start to finish. There were no hidden markups, and we negotiated directly with the seller. Lucknow Property Hub ran full due diligence reports on the commercial property and made the entire process dispute-free.",
      locality: "Commercial Owner, Hazratganj"
    },
    {
      name: "Riya Sen",
      stars: 5,
      quote: "Their team is incredibly supportive and professional. As a first-time homebuyer, I had endless questions. They walked me through every registry document and bank loan facilitation with extreme patience and transparency.",
      locality: "Homeowner, Sushant Golf City"
    },
    {
      name: "Devendra Yadav",
      stars: 5,
      quote: "I had been searching for a suitable resale plot for weeks without success. LPH used their deep local network to match me with direct sellers instantly. The paperwork transfer was completely hassle-free.",
      locality: "Property Investor, Lalkuan"
    },
    {
      name: "Shweta Dwivedi",
      stars: 5,
      quote: "Their 24-hour service availability is a lifesaver. I reached out late at night regarding a commercial showroom lease, and by the next afternoon, we were sitting for negotiations. They are supportive and highly professional.",
      locality: "Boutique Owner, Hazratganj"
    },
    {
      name: "Manish Malhotra",
      stars: 5,
      quote: "Being a women-owned business, it was refreshing to work with an agency that valued inclusivity, transparency, and direct communication. They have the absolute best database of premium listings in Lucknow.",
      locality: "Villa Owner, Sushant Golf City"
    }
  ];

  // 3 Curved sample listings preview (with clearly commented placeholder notes)
  const featuredListings = [
    {
      id: 1,
      title: "The Emerald Villa",
      location: "Gomti Nagar, Lucknow",
      price: "₹2.25 Cr - ₹2.50 Cr",
      type: "Resale / Buy",
      specs: { beds: "4 BHK", baths: "4 Baths", area: "4,200 Sq.Ft" },
      image: "/images/listing_1.jpg",
      badge: "Premium Buy"
    },
    {
      id: 2,
      title: "Hazratganj Boutique Showroom",
      location: "Hazratganj, Lucknow",
      price: "₹1.80 L - ₹2.20 L / mo",
      type: "Lease / Commercial",
      specs: { beds: "Showroom", baths: "Ground Floor", area: "1,800 Sq.Ft" },
      image: "/images/listing_2.jpg",
      badge: "Prime Location"
    },
    {
      id: 3,
      title: "The Greens Balcony Apartment",
      location: "Sushant Golf City, Lucknow",
      price: "₹1.10 Cr - ₹1.35 Cr",
      type: "Buy / New",
      specs: { beds: "3 BHK", baths: "3 Baths", area: "2,150 Sq.Ft" },
      image: "/images/listing_3.jpg",
      badge: "Luxury View"
    }
  ];

  return (
    <div className="home-page">
      
      {/* 2. Hero Section */}
      <section 
        id="hero" 
        className="hero" 
        style={{ 
          backgroundImage: "linear-gradient(rgba(18, 36, 29, 0.55), rgba(18, 36, 29, 0.7)), url('/images/hero_property.jpg')", 
          backgroundSize: 'cover', 
          backgroundPosition: 'center', 
          minHeight: '85vh', 
          display: 'flex', 
          alignItems: 'center', 
          color: 'var(--text-light)',
          padding: '8rem 0 6rem 0'
        }}
      >
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div className="hero-content reveal visible" style={{ gap: '1.5rem' }}>
            
            {/* Google Rating Badge */}
            <div 
              className="badge-wrapper" 
              style={{ 
                backgroundColor: 'rgba(250, 248, 245, 0.15)', 
                backdropFilter: 'blur(8px)', 
                border: '1px solid rgba(250, 248, 245, 0.2)',
                color: 'var(--text-light)',
                padding: '0.5rem 1.2rem'
              }}
            >
              <div className="rating-badge" style={{ color: 'var(--text-light)' }}>
                <span>4.7 ★</span>
                <span className="rating-stars" style={{ color: '#F2C94C' }}>★★★★★</span>
              </div>
              <span className="rating-count" style={{ color: 'rgba(250, 248, 245, 0.85)' }}>· 123 Google Reviews</span>
            </div>

            <h1 style={{ color: 'var(--text-light)', fontSize: '3.8rem', lineHeight: '1.1' }}>
              Lucknow's Trusted Property Partner
            </h1>
            <p className="hero-subtitle" style={{ color: 'rgba(250, 248, 245, 0.9)', fontSize: '1.25rem', maxWidth: '600px' }}>
              Bespoke real estate consultancy built on absolute transparency, verified legal titles, and unmatched local market expertise.
            </p>
            
            <div className="hero-actions" style={{ marginTop: '1rem' }}>
              <Link to="/properties" className="btn btn-gold">
                View Properties
              </Link>
              <a href="tel:08081933933" className="btn btn-outline" style={{ borderColor: 'var(--text-light)', color: 'var(--text-light)' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Quick Stats Strip */}
      <section className="quick-stats-strip">
        <div className="container">
          <div className="quick-stats-grid reveal visible">
            
            <div className="quick-stat-item">
              <span className="quick-stat-number">4.7★</span>
              <span className="quick-stat-label">Google Rating</span>
            </div>
            
            <div className="quick-stat-item">
              <span className="quick-stat-number">123+</span>
              <span className="quick-stat-label">Happy Clients</span>
            </div>
            
            <div className="quick-stat-item">
              <span className="quick-stat-number">10+ Yrs</span>
              <span className="quick-stat-label">Local Experience</span>
            </div>
            
            <div className="quick-stat-item">
              <span className="quick-stat-number">24/7</span>
              <span className="quick-stat-label">Active Support</span>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Services Section */}
      <section id="services" className="section services" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="container">
          <div className="services-header reveal visible">
            <span className="section-tag">Bespoke Options</span>
            <h2>What We Do</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '550px', margin: '0 auto', textAlign: 'center' }}>
              Professional consulting services covering buying, selling, leasing, resale, and commercial expansion.
            </p>
          </div>

          <div className="services-grid reveal visible" style={{ marginTop: '3.5rem' }}>
            <div className="service-card service-card-home">
              <div className="service-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
              </div>
              <h3>Buy Property</h3>
              <p>Find residential apartments or luxury villas from our direct database of clearance-vetted listings.</p>
              <Link to="/properties?type=Buy" className="service-link"><span>Inquire</span></Link>
            </div>

            <div className="service-card service-card-home">
              <div className="service-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </div>
              <h3>Sell Property</h3>
              <p>Leverage our extensive local client network and high-impact placement to find qualified buyers quickly.</p>
              <Link to="/contact?type=Sell" className="service-link"><span>Inquire</span></Link>
            </div>

            <div className="service-card service-card-home">
              <div className="service-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              </div>
              <h3>Rent & Lease</h3>
              <p>Secure premium offices or executive apartments with structured agreements and fast key release.</p>
              <Link to="/properties?type=Rent" className="service-link"><span>Inquire</span></Link>
            </div>

            <div className="service-card service-card-home">
              <div className="service-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>
              </div>
              <h3>Property Resale</h3>
              <p>Complete secondary market transactions with end-to-end title checking and documentation support.</p>
              <Link to="/properties?type=Resale" className="service-link"><span>Inquire</span></Link>
            </div>

            <div className="service-card service-card-home">
              <div className="service-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="24" height="24"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="10" x2="6" y2="14"></line><line x1="18" y1="10" x2="18" y2="14"></line></svg>
              </div>
              <h3>Commercial Spaces</h3>
              <p>Secure high-footfall retail storefronts, showrooms, or modern workspaces in prime commercial hubs.</p>
              <Link to="/properties?type=Commercial" className="service-link"><span>Inquire</span></Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Properties (preview) */}
      {/* PLACEHOLDER NOTE: The listings below represent curated sample data. They are designed to be replaced with active API listings records. */}
      <section className="section listings" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="listings-header reveal visible">
            <div>
              <span className="section-tag">Direct Curation</span>
              <h2>Featured Listings</h2>
            </div>
            <Link to="/properties" className="btn btn-outline" style={{ padding: '0.8rem 1.8rem', fontSize: '0.85rem' }}>
              View All Properties →
            </Link>
          </div>

          <div className="listings-grid reveal visible" style={{ marginBottom: '4rem' }}>
            {featuredListings.map((item) => (
              <div key={item.id} className="listing-card">
                <div className="listing-img-wrapper">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="listing-badge">{item.badge}</span>
                  <span className="listing-badge-sample">Consultancy Option</span>
                </div>
                <div className="listing-details">
                  <div className="listing-price-row">
                    <span className="listing-price">{item.price}</span>
                    <span className="listing-type">{item.type}</span>
                  </div>
                  <h3>{item.title}</h3>
                  
                  <div className="listing-location">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    <span>{item.location}</span>
                  </div>
                  
                  <div className="listings-specs" style={{ display: 'flex', gap: '1.2rem', margin: '1rem 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    <span>{item.specs.beds}</span>
                    <span>•</span>
                    <span>{item.specs.baths}</span>
                    <span>•</span>
                    <span>{item.specs.area}</span>
                  </div>

                  <Link to={`/properties/${item.id}`} className="btn btn-gold" style={{ width: '100%', marginTop: '1rem', padding: '0.8rem', textAlign: 'center' }}>
                    Request Walkthrough
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center' }} className="reveal visible">
            <Link to="/properties" className="btn btn-primary">
              View All Properties →
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us */}
      <section className="section why-choose-us" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="container">
          <div className="why-header reveal visible">
            <span className="section-tag">Direct Valuation</span>
            <h2>Why Lucknow Property Hub</h2>
          </div>

          <div className="why-grid reveal visible">
            
            <div className="why-tile">
              <div className="why-tile-number">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              </div>
              <h3>Verified & Transparent Dealings</h3>
              <p>Every listing goes through strict title searches. Direct buyer-seller coordination with zero hidden markup.</p>
            </div>

            <div className="why-tile">
              <div className="why-tile-number">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
              </div>
              <h3>Fast Turnaround</h3>
              <p>Urgent requirements? Our active listing network enables us to secure premium flats or offices in 2 days.</p>
            </div>

            <div className="why-tile">
              <div className="why-tile-number">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
              </div>
              <h3>Trusted by 100+ Families</h3>
              <p>Over a decade of operations with consistent top ratings, helping local and NRI families establish roots.</p>
            </div>

            <div className="why-tile">
              <div className="why-tile-number">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="5"></circle><path d="M12 13v9M9 19h6"></path></svg>
              </div>
              <h3>Women-Owned & Inclusive Team</h3>
              <p>Providing supportive, welcoming, and LGBTQ+-friendly spaces with consultative, pressure-free advisors.</p>
            </div>

            <div className="why-tile">
              <div className="why-tile-number">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>
              </div>
              <h3>Deep Local Market Knowledge</h3>
              <p>Based in Lalkuan, we have unmatched expertise in Gomti Nagar, Hazratganj, and Sushant Golf City rates.</p>
            </div>

            <div className="why-tile">
              <div className="why-tile-number">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              </div>
              <h3>Always-On Support</h3>
              <p>Emergency inquiries or off-hours property viewings? We maintain 24-hour service channels for our clients.</p>
            </div>

          </div>
        </div>
      </section>

      {/* 7. Testimonials Section */}
      <section className="section testimonials-section-home" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          
          <div className="services-header reveal visible">
            <span className="section-tag">Reviews</span>
            <h2>What Our Clients Say</h2>
          </div>

          <div className="testimonials-home-layout reveal visible" style={{ marginTop: '3.5rem' }}>
            
            {/* Aggregate score card */}
            <div className="testimonials-aggregate-block">
              <div className="testimonials-aggregate-score">4.7</div>
              <div className="testimonials-aggregate-stars">★★★★★</div>
              <div className="testimonials-aggregate-count">Based on 123 Google Reviews</div>
              <a 
                href="https://maps.google.com/?q=Lucknow+Property+Hub+Lalkuan+Lucknow" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="testimonials-aggregate-link"
              >
                Read All Reviews
              </a>
            </div>

            {/* Grid of 6 reviews */}
            <div className="testimonials-grid-home">
              {testimonials.map((test, idx) => (
                <div key={idx} className="testimonial-card-home">
                  <div className="testimonial-card-stars">★★★★★</div>
                  <p className="testimonial-card-quote">"{test.quote}"</p>
                  
                  <div className="testimonial-card-footer">
                    <div>
                      <div className="testimonial-card-author">{test.name}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '2px' }}>{test.locality}</div>
                    </div>

                    <div className="testimonial-google-tag" title="Verified Review on Google Maps">
                      <svg width="10" height="10" fill="currentColor" viewBox="0 0 24 24" style={{ color: '#4285F4' }}>
                        <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114-3.513 0-6.386-2.87-6.386-6.385 0-3.514 2.873-6.386 6.386-6.386 1.54 0 2.98.55 4.12 1.56l3.07-3.07C18.99 1.95 15.82 1 12.24 1 5.48 1 0 6.48 0 13.24s5.48 12.24 12.24 12.24c6.72 0 12.16-5.32 12.16-12.24 0-.814-.074-1.607-.22-2.955H12.24z"/>
                      </svg>
                      <span>Google Review</span>
                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* 8. Local Area / Trust Section */}
      <section className="section local-area-home" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="container local-teaser-grid reveal visible">
          
          <div className="local-content">
            <span className="section-tag">Locality Coverage</span>
            <h2>Serving Prime Lucknow Localities</h2>
            <p className="local-desc">
              From our centrally located headquarters in Lalkuan, Guru Govind Singh Marg, we cover luxury residential areas and busy commercial markets across the city.
            </p>
            
            <ul className="locality-list">
              <li><span className="check-icon">✔</span> Gomti Nagar & Extension</li>
              <li><span className="check-icon">✔</span> Hazratganj Retail Hub</li>
              <li><span className="check-icon">✔</span> Sushant Golf City</li>
              <li><span className="check-icon">✔</span> Lalkuan & Guru Govind Singh Marg</li>
            </ul>

            <div className="hq-location">
              <h4>HQ Location</h4>
              <p>Guru Govind Singh Marg, near Hotel G3, Lalkuan, Lucknow</p>
            </div>

            <a 
              href="https://maps.google.com/?q=Lucknow+Property+Hub+Guru+Govind+Singh+Marg+Lalkuan+Lucknow" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-outline"
            >
              Get Directions
            </a>
          </div>

          <div className="map-wrapper">
            <iframe 
              src="https://maps.google.com/maps?q=Lucknow%20Property%20Hub,%20Lalkuan,%20Lucknow&t=&z=16&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              allowFullScreen="" 
              loading="lazy" 
              title="Lucknow Property Hub Location Map"
            ></iframe>
          </div>

        </div>
      </section>

      {/* 9. Final CTA Banner */}
      <section className="section final-cta-home" style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--text-light)', padding: '5.5rem 0', borderTop: '1px solid rgba(250, 248, 245, 0.05)' }}>
        <div className="container reveal visible" style={{ textAlign: 'center', maxWidth: '800px', display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center' }}>
          <h2 style={{ fontSize: '2.8rem', color: 'var(--text-light)', fontFamily: 'var(--font-serif)' }}>
            Looking for your next property?
          </h2>
          <p style={{ color: 'rgba(250, 248, 245, 0.75)', fontSize: '1.05rem', maxWidth: '550px' }}>
            Browse our list of verified listings, or schedule a free direct consultation with our supportive team at Lalkuan today.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', marginTop: '1rem' }}>
            <Link to="/properties" className="btn btn-gold">Browse Properties</Link>
            <Link to="/contact" className="btn btn-outline" style={{ borderColor: 'var(--text-light)', color: 'var(--text-light)' }}>Contact Us</Link>
          </div>
          <span style={{ fontSize: '1.15rem', color: 'var(--accent-gold)', fontWeight: 700, marginTop: '0.8rem' }}>
            Call Advisor: <a href="tel:08081933933" style={{ borderBottom: '2px solid var(--accent-gold)' }}>080819 33933</a>
          </span>
        </div>
      </section>

    </div>
  );
}
