import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

export default function FeaturedListings() {
  const listings = [
    {
      id: 1,
      title: "The Emerald Villa",
      location: "Gomti Nagar, Lucknow",
      price: "₹2.25 Cr - ₹2.50 Cr",
      type: "Resale / Buy",
      specs: { beds: "4 BHK", baths: "4 Baths", area: "4,200 Sq.Ft" },
      image: "/images/listing_1.jpg",
      tag: "Residential",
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
      tag: "Commercial",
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
      tag: "Golf Facing",
      badge: "Luxury View"
    }
  ];

  const [activeModalProperty, setActiveModalProperty] = useState(null);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', time: 'Morning (10AM - 1PM)' });

  const openInquiryModal = (property) => {
    setActiveModalProperty(property);
    setInquirySubmitted(false);
    setFormData({ name: '', phone: '', time: 'Morning (10AM - 1PM)' });
  };

  const closeModal = () => {
    setActiveModalProperty(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please fill in your name and phone number.");
      return;
    }

    const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    console.log("Featured Modal Inquiring process started:", { property: activeModalProperty.title, ...formData });

    // 1. Insert into Supabase inquiries table
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('inquiries')
          .insert([
            {
              name: formData.name,
              phone: formData.phone,
              type: activeModalProperty.type || 'Buy Property',
              message: `Scheduled Walkthrough Preference: ${formData.time}`,
              property: activeModalProperty.title
            }
          ]);
        if (error) throw error;
        console.log("Modal inquiry written successfully to Supabase.");
      } catch (err) {
        console.error("Supabase write failed:", err.message);
      }
    } else {
      console.warn("Skipping Supabase insert (client not configured/offline).");
    }

    // 2. Email forwarding to target address
    try {
      const response = await fetch("https://formsubmit.co/ajax/pratyush.epi.spn117@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          _subject: `Lucknow Property Hub - Walkthrough Booking: ${formData.name}`,
          _honey: "",
          name: formData.name,
          phone: formData.phone,
          requirement_type: activeModalProperty.type,
          message: `Preferred Walkthrough Time: ${formData.time}`,
          property_context: activeModalProperty.title
        })
      });
      const resData = await response.json();
      if (response.ok) {
        console.log("Modal inquiry email successfully sent via FormSubmit:", resData);
      } else {
        console.error("FormSubmit error response received:", resData);
      }
    } catch (err) {
      console.error("Email delivery failed:", err);
    }

    setInquirySubmitted(true);
    setTimeout(() => {
      closeModal();
    }, 2000);
  };

  return (
    <section id="listings" className="section listings">
      <div className="container">
        <div className="listings-header reveal visible">
          <div>
            <span className="section-tag">Curated Portfolio</span>
            <h2>Featured Consultations</h2>
          </div>
          <a href="#contact" className="btn btn-outline" style={{ padding: '0.8rem 1.8rem', fontSize: '0.85rem' }}>View All Listings</a>
        </div>

        <div className="listings-grid reveal visible">
          {listings.map((item) => (
            <div key={item.id} className="listing-card">
              <div className="listing-img-wrapper">
                <img src={item.image} alt={item.title} loading="lazy" />
                <span className="listing-badge">{item.badge}</span>
                <span className="listing-badge-sample">Sample Content</span>
              </div>
              <div className="listing-details">
                <div className="listing-price-row">
                  <span className="listing-price">{item.price}</span>
                  <span className="listing-type">{item.type}</span>
                </div>
                <h3>{item.title}</h3>
                <div className="listing-location">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <span>{item.location}</span>
                </div>
                
                <div className="listing-specs">
                  <div className="listing-spec-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    </svg>
                    <span>{item.specs.beds}</span>
                  </div>
                  <div className="listing-spec-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    </svg>
                    <span>{item.specs.baths}</span>
                  </div>
                  <div className="listing-spec-item">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    </svg>
                    <span>{item.specs.area}</span>
                  </div>
                </div>

                <button 
                  onClick={() => openInquiryModal(item)} 
                  className="btn btn-gold" 
                  style={{ width: '100%', marginTop: '1rem', padding: '0.8rem' }}
                >
                  Request Consultation
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Inquiry Modal */}
      {activeModalProperty && (
        <div className={`modal-overlay ${activeModalProperty ? 'active' : ''}`} onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal} aria-label="Close Modal">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            {inquirySubmitted ? (
              <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--accent-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '1.5rem' }}>
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <h3 style={{ color: 'var(--accent-primary)' }}>Request Received</h3>
                <p style={{ margin: '1rem 0' }}>Thank you. One of our consultants will call you shortly regarding <strong>{activeModalProperty.title}</strong>.</p>
              </div>
            ) : (
              <>
                <span className="section-tag" style={{ fontSize: '0.75rem' }}>Property Inquiry</span>
                <h3 style={{ marginTop: '0.5rem', fontSize: '1.8rem' }}>{activeModalProperty.title}</h3>
                <p>Submit your contact details and a consultant will reach out to discuss pricing details and schedule a walkthrough.</p>
                
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label htmlFor="modal-name">Full Name</label>
                    <input 
                      type="text" 
                      id="modal-name" 
                      name="name" 
                      className="form-control" 
                      value={formData.name} 
                      onChange={handleInputChange} 
                      placeholder="e.g. Priyanshu Singh" 
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="modal-phone">Phone Number</label>
                    <input 
                      type="tel" 
                      id="modal-phone" 
                      name="phone" 
                      className="form-control" 
                      value={formData.phone} 
                      onChange={handleInputChange} 
                      placeholder="e.g. 0987654321" 
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="modal-time">Preferred Contact Time</label>
                    <select 
                      id="modal-time" 
                      name="time" 
                      className="form-control" 
                      value={formData.time} 
                      onChange={handleInputChange}
                    >
                      <option value="Morning (10AM - 1PM)">Morning (10AM - 1PM)</option>
                      <option value="Afternoon (1PM - 5PM)">Afternoon (1PM - 5PM)</option>
                      <option value="Evening (5PM - 8PM)">Evening (5PM - 8PM)</option>
                    </select>
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                    Confirm Request
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
