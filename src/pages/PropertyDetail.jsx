import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { allListings } from './Properties';

export default function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Find property by id
  const property = allListings.find(item => item.id === parseInt(id));

  if (!property) {
    return (
      <div className="container page-offset" style={{ padding: '8rem 2rem', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--accent-primary)', fontSize: '2.5rem' }}>Listing Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', margin: '1.5rem 0' }}>The property you are trying to view does not exist or has been archived.</p>
        <Link to="/properties" className="btn btn-primary">Return to Catalog</Link>
      </div>
    );
  }

  // Gallery thumbnail state
  const [activeImg, setActiveImg] = useState(property.image);
  
  // Mock alternative gallery images (reusing our custom assets with varying names/aspects)
  const thumbnails = [
    property.image,
    "/images/about_interior.jpg",
    "/images/hero_property.jpg",
    "/images/listing_1.jpg"
  ];

  return (
    <div className="property-detail-page page-offset">
      {/* Detail Header Banner */}
      <section className="page-banner">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/properties">Properties</Link>
            <span>/</span>
            <span style={{ color: 'var(--accent-secondary)' }}>{property.title}</span>
          </div>
          <h1 style={{ marginTop: '0.8rem', fontSize: '2.8rem' }}>{property.title}</h1>
          <div className="listing-location" style={{ marginTop: '0.5rem', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
            <span style={{ color: 'var(--text-secondary)' }}>{property.location}, Lucknow, Uttar Pradesh</span>
          </div>
        </div>
      </section>

      {/* Main Content Details */}
      <section className="section" style={{ paddingTop: '4rem' }}>
        <div className="container detail-grid">
          
          {/* Left Column: Media & Info */}
          <div className="detail-content reveal visible">
            
            {/* Gallery Showcase */}
            <div className="detail-gallery">
              <div className="detail-main-img">
                <img src={activeImg} alt={property.title} />
              </div>
              <div className="detail-thumbnails">
                {thumbnails.map((thumb, idx) => (
                  <div 
                    key={idx} 
                    className={`detail-thumb ${activeImg === thumb ? 'active' : ''}`}
                    onClick={() => setActiveImg(thumb)}
                  >
                    <img src={thumb} alt={`Thumbnail ${idx + 1}`} />
                  </div>
                ))}
              </div>
            </div>

            {/* Spec Details Bar */}
            <div className="detail-specs-grid">
              <div className="detail-spec-box">
                <span className="detail-spec-label">Configuration</span>
                <span className="detail-spec-val">{property.beds}</span>
              </div>
              <div className="detail-spec-box">
                <span className="detail-spec-label">Baths / Floor</span>
                <span className="detail-spec-val">{property.baths}</span>
              </div>
              <div className="detail-spec-box">
                <span className="detail-spec-label">Built-up Area</span>
                <span className="detail-spec-val">{property.area}</span>
              </div>
            </div>

            {/* Description */}
            <div className="detail-desc">
              <h3>About the Property</h3>
              <p>{property.description}</p>
              <p>
                As a designated listing curated by **Lucknow Property Hub**, this property has completed our strict legal check guidelines, verifying the absolute transferability of the ownership title, structural safety compliance, and direct value matching with standard market indices.
              </p>
            </div>

            {/* Key Features */}
            <div className="detail-desc" style={{ borderTop: '1px solid var(--border-light)', paddingTop: '2rem' }}>
              <h3>Premium Amenities & Highlights</h3>
              <ul className="features-list">
                {property.features.map((feat, idx) => (
                  <li key={idx}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent-secondary)' }}>
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Right Column: Sticky Pricing & Call to Action */}
          <div className="reveal visible">
            <div className="detail-sidebar-box">
              <span className="detail-spec-label">Consultation Pricing</span>
              <div className="detail-sidebar-price">{property.priceDisplay}</div>
              <span className="detail-sidebar-type">{property.type} Space</span>

              <h4 style={{ fontSize: '1.2rem', color: 'var(--accent-primary)', marginBottom: '0.8rem', borderTop: '1px solid var(--border-light)', paddingTop: '1.5rem' }}>
                Interested in a walkthrough?
              </h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                Contact our consulting desk to schedule a private walkthrough session, request legal titles registry papers, or offer direct price negotiations.
              </p>

              <Link 
                to={`/contact?property=${encodeURIComponent(property.title)}`} 
                className="btn btn-primary" 
                style={{ width: '100%', textAlign: 'center', marginBottom: '1rem' }}
              >
                Enquire Now
              </Link>
              
              <a 
                href="tel:08081933933" 
                className="btn btn-outline" 
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                Call 080819 33933
              </a>

              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', display: 'block', marginTop: '1.5rem' }}>
                *Sample Content — For Demonstration Consultations Only.
              </span>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
