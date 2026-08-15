import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import WhatsAppIcon from '../components/WhatsAppIcon';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const propertyInquiry = searchParams.get('property') || '';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'Buy Property',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  // Pre-fill message if property parameter is present
  useEffect(() => {
    if (propertyInquiry) {
      setFormData(prev => ({
        ...prev,
        message: `I am interested in scheduling a walkthrough or receiving legal documentation for the listing: "${propertyInquiry}".`
      }));
    }
  }, [propertyInquiry]);

  const handleChange = (e) => {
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
    console.log("Form submission process started:", formData);

    // 1. Save to Supabase
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('inquiries')
          .insert([
            {
              name: formData.name,
              email: formData.email || null,
              phone: formData.phone,
              type: formData.type,
              message: formData.message || null,
              property: propertyInquiry || null
            }
          ]);
        if (error) throw error;
        console.log("Saved submission successfully to Supabase database.");
      } catch (err) {
        console.error("Supabase write failed:", err.message);
      }
    } else {
      console.warn("Skipping Supabase insert (client not configured/offline).");
    }

    // 2. Email notification to user requested target
    try {
      const response = await fetch("https://formsubmit.co/ajax/pratyush.epi.spn117@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          _subject: `Lucknow Property Hub - New Inquiry: ${formData.name}`,
          _honey: "", // honeypot spam protection
          name: formData.name,
          email: formData.email || "No Email Provided",
          phone: formData.phone,
          requirement_type: formData.type,
          message: formData.message || "No message body details",
          property_context: propertyInquiry || "General Inquiry"
        })
      });
      const resData = await response.json();
      if (response.ok) {
        console.log("Emailed notification successfully via FormSubmit:", resData);
      } else {
        console.error("FormSubmit error response received:", resData);
      }
    } catch (err) {
      console.error("FormSubmit email delivery failed:", err);
    }

    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      type: 'Buy Property',
      message: ''
    });
  };

  return (
    <div className="contact-page page-offset">
      {/* Page Banner */}
      <section className="page-banner">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--accent-secondary)' }}>Contact</span>
          </div>
          <h1 style={{ marginTop: '0.8rem' }}>Connect With Our Advisors</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Submit an inquiry or call us directly. We are open daily for premium consulting.</p>
        </div>
      </section>

      {/* Main Form & Contact Section */}
      <section className="section" style={{ paddingTop: '4rem' }}>
        <div className="container grid-2">
          
          {/* Left Column: Direct info & Maps */}
          <div className="contact-info reveal visible">
            <span className="section-tag">Direct Lines</span>
            <h2>Let's Discuss Your Project</h2>
            <p style={{ color: 'var(--text-secondary)' }}>
              Whether you are buying a premium villa, selling a residential flat, or securing corporate leases, our team guides you from start to finish.
            </p>

            <div className="contact-details-list" style={{ margin: '2rem 0' }}>
              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                </div>
                <div className="contact-detail-text">
                  <h4>Call Directly</h4>
                  <a href="tel:08081933933" style={{ fontSize: '1.25rem', fontWeight: 700 }}>080819 33933</a>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-detail-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                </div>
                <div className="contact-detail-text">
                  <h4>Office Hours</h4>
                  <p>Open daily from 10:00 AM to 9:00 PM</p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Call CTAs */}
            <div className="contact-direct-call">
              <h4 style={{ color: 'var(--accent-primary)', fontSize: '1.15rem' }}>Alternate Inquiries</h4>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Want a direct chat on chat messaging? Tap below to send a WhatsApp template or call us.
              </p>
              
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <a 
                  href="https://wa.me/918081933933?text=Hi%2C%20I%20am%20inquiring%20about%20properties%20in%20Lucknow%20via%20your%20website." 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-whatsapp"
                >
                  <WhatsAppIcon size={18} style={{ marginRight: '0.5rem' }} />
                  Message WhatsApp
                </a>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="map-placeholder" style={{ marginTop: '2rem', height: '280px' }}>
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

          {/* Right Column: Form */}
          <div className="contact-form-container reveal visible">
            {submitted ? (
              <div className="form-success">
                <h3 style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>Message Sent!</h3>
                <p>Thank you for getting in touch. One of our professional advisors will respond to you within 24 hours.</p>
                <button 
                  className="btn btn-outline" 
                  style={{ marginTop: '1.5rem', padding: '0.6rem 1.2rem' }}
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="contact-name">Full Name</label>
                  <input 
                    type="text" 
                    id="contact-name" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    className="form-control" 
                    placeholder="Your Name" 
                    required 
                  />
                </div>
                
                <div className="grid-2" style={{ gap: '1.5rem', marginBottom: '0', gridTemplateColumns: '1fr 1fr' }}>
                  <div className="form-group">
                    <label htmlFor="contact-phone">Phone Number</label>
                    <input 
                      type="tel" 
                      id="contact-phone" 
                      name="phone" 
                      value={formData.phone} 
                      onChange={handleChange} 
                      className="form-control" 
                      placeholder="Your Phone Number" 
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="contact-email">Email Address</label>
                    <input 
                      type="email" 
                      id="contact-email" 
                      name="email" 
                      value={formData.email} 
                      onChange={handleChange} 
                      className="form-control" 
                      placeholder="name@domain.com" 
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-type">Requirement Type</label>
                  <select 
                    id="contact-type" 
                    name="type" 
                    value={formData.type} 
                    onChange={handleChange} 
                    className="form-control"
                  >
                    <option value="Buy Property">Buy Property</option>
                    <option value="Sell Property">Sell Property</option>
                    <option value="Rent or Lease">Rent or Lease</option>
                    <option value="Property Resale">Property Resale</option>
                    <option value="Commercial Space">Commercial Space</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">Consulting Requirements</label>
                  <textarea 
                    id="contact-message" 
                    name="message" 
                    value={formData.message} 
                    onChange={handleChange} 
                    className="form-control" 
                    placeholder="Tell us about the property location, size, or budget details..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Send Message
                </button>
              </form>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}
