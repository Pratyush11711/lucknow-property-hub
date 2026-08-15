import React from 'react';

export default function WhyChooseUs() {
  const features = [
    {
      num: '01',
      title: 'Verified Listings Only',
      desc: 'Every property on our roster goes through exhaustive legal checks and title clearance verification to ensure 100% dispute-free deals.'
    },
    {
      num: '02',
      title: 'Fast 2-Day Turnaround',
      desc: 'Our deep network and active listings enable us to find, negotiate, and finalize apartments or commercial spaces within 48 hours for urgent needs.'
    },
    {
      num: '03',
      title: 'Transparent Dealings',
      desc: 'No hidden charges, no padded pricing. We believe in straightforward documentation and direct consultation with buyers and sellers.'
    },
    {
      num: '04',
      title: '24/7 Availability',
      desc: 'Real estate emergencies or late-hour viewing windows? We are accessible around the clock to support your inquiries and transaction steps.'
    },
    {
      num: '05',
      title: 'Local Market Expertise',
      desc: 'Decades of operating in Lucknow gives us unmatched insights into upcoming growth corridors, pricing trends, and area developments.'
    },
    {
      num: '06',
      title: 'Supportive Guidance',
      desc: 'From initial search, viewings, and title checks, to bank loans and registry documentation, our staff supports you step-by-step.'
    }
  ];

  return (
    <section id="why-choose-us" className="section why-choose-us">
      <div className="container">
        <div className="why-header reveal visible">
          <span className="section-tag">Distinction</span>
          <h2>Why Discerned Clients Choose Us</h2>
        </div>
        
        <div className="why-grid reveal visible">
          {features.map((feature, idx) => (
            <div key={idx} className="why-tile">
              <span className="why-tile-number">{feature.num}</span>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
