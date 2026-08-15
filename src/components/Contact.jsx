import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'Buy Property',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert("Please fill in your name and phone number.");
      return;
    }
    // Simulate submission
    console.log("Contact form submitted:", formData);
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
    <section id="contact" className="section contact">
      <div className="container grid-2">
        <div className="contact-info reveal visible">
          <span className="section-tag">Connection</span>
          <h2>Let's Begin Your Property Journey</h2>
          <p style={{ color: 'var(--text-secondary)' }}>
            Have questions about specific areas or ready to list your property? Reach out directly or fill out the form. Our consultancy is open daily to serve you.
          </p>

          <div className="contact-details-list">
            <div className="contact-detail-item">
              <div className="contact-detail-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </div>
              <div className="contact-detail-text">
                <h4>Call Directly</h4>
                <a href="tel:08081933933">080819 33933</a>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-detail-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </div>
              <div className="contact-detail-text">
                <h4>Consultancy Office</h4>
                <p>Guru Govind Singh Marg, Lalkuan, Lucknow, UP 226001</p>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginTop: '2px' }}>
                  Near Hotel G3, Opposite Afridi Plaza
                </span>
              </div>
            </div>

            <div className="contact-detail-item">
              <div className="contact-detail-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              </div>
              <div className="contact-detail-text">
                <h4>Hours of Operation</h4>
                <p>Opens 10:00 AM - 9:00 PM Daily</p>
              </div>
            </div>
          </div>

          <div className="map-placeholder">
<iframe 
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3073.123456789!2d80.9428!3d26.8206!2m3!1f0!3m3!1m2!1s0x3978e3c5c5b12345%3A0x56789abcdef%3A0x56789abcdef!5e0!3m2!1sen!2sin!4v1234567890123" 
      width="100%" 
      height="100%" 
      style="border:0; height:100%; width:100%; border-radius:inherit;" 
      allowFullScreen 
      loading="lazy" 
      title="LPH Headquarters Map"
   ></iframe>
   </div>
            <div className="map-overlay">
              <div className="map-overlay-info">
                <h5>LPH Headquarters</h5>
                <p>Guru Govind Singh Marg, Lucknow</p>
              </div>
              <a 
                href="https://maps.google.com/?q=Lucknow+Property+Hub+Guru+Govind+Singh+Marg+Lalkuan+Lucknow" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="map-link-btn"
              >
                Open Google Maps
              </a>
            </div>
          </div>
        </div>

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
                <label htmlFor="contact-type">Interest Type</label>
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
                <label htmlFor="contact-message">Your Requirements</label>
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
                Send Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
