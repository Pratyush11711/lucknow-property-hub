import React, { useState, useEffect, useRef } from 'react';

export default function Testimonials() {
  const reviews = [
    {
      quote: "I was looking for a 3BHK flat in Gomti Nagar on an urgent basis. The team at Lucknow Property Hub understood my requirements instantly and literally locked in the perfect flat within 2 days! Their speed and responsiveness are unparalleled.",
      name: "Priya Sharma",
      role: "Residential Buyer, Gomti Nagar"
    },
    {
      quote: "As an out-of-state investor, I was skeptical about property titles in Lucknow. LPH did all the heavy lifting, ran full due diligence reports on the retail showroom, and made the entire resale process completely hassle-free.",
      name: "Rajesh Kapoor",
      role: "Commercial Investor, Hazratganj"
    },
    {
      quote: "Their 24-hour service availability is a lifesaver. I called them late at night regarding a commercial lease, and by the next afternoon we were sitting for negotiations. They are extremely professional and absolutely transparent.",
      name: "Amit Mishra",
      role: "Retail Owner, Guru Govind Singh Marg"
    },
    {
      quote: "Being a women-owned business, it was refreshing to work with an agency that valued inclusivity, transparency, and patience. Their team is supportive, highly professional, and has the strongest local network in Lucknow.",
      name: "Anjali & Sunita Verma",
      role: "Homeowners, Sushant Golf City"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef(null);

  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % reviews.length);
    }, 6000);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handlePrev = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + reviews.length) % reviews.length);
    resetTimer();
  };

  const handleNext = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % reviews.length);
    resetTimer();
  };

  return (
    <section id="testimonials" className="section testimonials">
      <div className="container">
        <div className="testimonials-container reveal visible">
          <div className="star-rating">★★★★★</div>
          
          <div className="testimonial-slider">
            {reviews.map((review, idx) => (
              <div 
                key={idx} 
                className={`testimonial-slide ${idx === activeIndex ? 'active' : ''}`}
              >
                <blockquote className="testimonial-quote">
                  "{review.quote}"
                </blockquote>
                <div className="testimonial-author">{review.name}</div>
                <div className="testimonial-role">{review.role}</div>
              </div>
            ))}
          </div>

          <div className="carousel-nav">
            <button 
              onClick={handlePrev} 
              className="carousel-nav-btn" 
              aria-label="Previous Review"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
            </button>
            <button 
              onClick={handleNext} 
              className="carousel-nav-btn" 
              aria-label="Next Review"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
