import React from 'react';

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container grid-2">
        <div className="about-visual reveal visible">
          <div className="about-img-frame">
            <img src="/images/about_interior.jpg" alt="Luxurious residential living area interior" loading="lazy" />
          </div>
          <div className="about-decorative-badge">
            <span>Est.</span>
            <span>2011</span>
            <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '3px' }}>Lucknow</span>
          </div>
        </div>
        
        <div className="about-story reveal visible">
          <span className="section-tag">Our Philosophy</span>
          <h2>Built on Trust, Integrity, and Inclusivity</h2>
          <p>
            At Lucknow Property Hub, we believe that finding a home or commercial space is about more than just transactions—it's about laying down roots and building futures. Founded with a vision to bring absolute transparency and premium personalized service to Lucknow's real estate market, we have grown into one of the city's most respected consultants.
          </p>
          <p>
            We take pride in our identity as a women-owned business and an inclusive, LGBTQ+-friendly consultancy. Our team operates with a trust-first approach, vetting every listing meticulously to ensure legal clarity and absolute peace of mind.
          </p>
          <p>
            Whether you are looking to purchase your dream apartment in Gomti Nagar, secure a high-yield retail store in Hazratganj, or rent a spacious flat within 48 hours, our extensive local network and dedicated staff ensure a seamless, hassle-free experience.
          </p>
          
          <div className="identity-badges-row">
            <div className="identity-badge" title="Certified Women-Owned Business">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="5"></circle>
                <path d="M12 13v9M9 19h6"></path>
              </svg>
              <span>Women-Owned Business</span>
            </div>
            <div className="identity-badge" title="LGBTQ+ Friendly Space">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              <span>LGBTQ+ Friendly</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
