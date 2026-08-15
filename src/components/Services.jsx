import React from 'react';

export default function Services() {
  const servicesList = [
    {
      id: 'buy',
      title: 'Buy Property',
      description: 'Find your perfect residential home or commercial space from our curated portfolio of verified listings across prime Lucknow locations.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
      )
    },
    {
      id: 'sell',
      title: 'Sell Property',
      description: 'Leverage our deep local network and modern premium marketing strategies to find vetted buyers and secure the absolute best market valuation.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
      )
    },
    {
      id: 'rent',
      title: 'Rent & Lease',
      description: 'Unlock access to high-end rental apartments, villas, and commercial spaces with completely structured, legally secure agreements.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
      )
    },
    {
      id: 'resale',
      title: 'Property Resale',
      description: 'Hassle-free documentation and title verification transfers to complete secondary market transactions with zero disputes.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
          <polyline points="23 4 23 10 17 10"></polyline>
          <polyline points="1 20 1 14 7 14"></polyline>
          <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path>
        </svg>
      )
    },
    {
      id: 'commercial',
      title: 'Commercial Spaces',
      description: 'Secure premium high-footfall showrooms, modern office buildings, and retail spaces in Gomti Nagar, Hazratganj, and Lalkuan.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="24" height="24">
          <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
          <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
          <line x1="6" y1="10" x2="6" y2="14"></line>
          <line x1="18" y1="10" x2="18" y2="14"></line>
        </svg>
      )
    }
  ];

  return (
    <section id="services" className="section services">
      <div className="container">
        <div className="services-header reveal visible">
          <span className="section-tag">Expertise</span>
          <h2>Our Bespoke Real Estate Services</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '550px', textAlign: 'center' }}>
            We provide comprehensive residential and commercial services built on professional expertise, direct networking, and complete paperwork compliance.
          </p>
        </div>
        
        <div className="services-grid reveal visible">
          {servicesList.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact" className="service-link">
                <span>Inquire Now</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
