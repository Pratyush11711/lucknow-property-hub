import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

export const allListings = [
  {
    id: 1,
    title: "The Emerald Villa",
    location: "Gomti Nagar",
    priceVal: 24000000, // 2.4 Cr
    priceDisplay: "₹2.25 Cr - ₹2.50 Cr",
    type: "Buy",
    beds: "4 BHK",
    baths: "4 Baths",
    area: "4,200 Sq.Ft",
    image: "/images/listing_1.jpg",
    badge: "Premium Buy",
    description: "Nestled in Lucknow's most prestigious enclave in Gomti Nagar, The Emerald Villa is a masterclass in modern contemporary design. Featuring premium cream stone plaster arches, double-height ceilings, a private landscaped lawn, and top-tier safety fittings, this property represents the pinnacle of residential luxury.",
    features: ["Private Garden", "Double-Height Foyer", "Pre-installed Smart Security", "Italian Marble Flooring", "24/7 Water & Power Back", "Separate Servant Quarters"]
  },
  {
    id: 2,
    title: "Hazratganj Boutique Showroom",
    location: "Hazratganj",
    priceVal: 200000, // 2L / mo
    priceDisplay: "₹1.80 L - ₹2.20 L / mo",
    type: "Commercial",
    beds: "Commercial",
    baths: "Ground Floor",
    area: "1,800 Sq.Ft",
    image: "/images/listing_2.jpg",
    badge: "Prime Location",
    description: "Located on a high-footfall main street in Hazratganj, this boutique commercial showroom boasts excellent visibility and premium aesthetics. Featuring large glass panes, high ceilings, structural compliance, and easy parking nearby, it is ideal for premium apparel, jewelry, or cafe businesses looking for immediate prestige.",
    features: ["Main Street Visibility", "Wide 30ft Storefront Glass", "Air Conditioning Provision", "Heavy Electrical Load Capacity", "CCTV Prepared", "Fire Safety Alarms Installed"]
  },
  {
    id: 3,
    title: "The Greens Balcony Apartment",
    location: "Sushant Golf City",
    priceVal: 12500000, // 1.25 Cr
    priceDisplay: "₹1.10 Cr - ₹1.35 Cr",
    type: "Rent", // Or Rent/Lease
    beds: "3 BHK",
    baths: "3 Baths",
    area: "2,150 Sq.Ft",
    image: "/images/listing_3.jpg",
    badge: "Luxury View",
    description: "Overlooking the lush, rolling greens of the Sushant Golf City championship course, this premium apartment offers serene panoramic views and exquisite living conditions. The balcony features premium timber paneling, cozy space for outdoor seating, and absolute privacy, combined with first-class building amenities.",
    features: ["Golf Course View Balcony", "Modular Premium Kitchen", "Gated Community Security", "Infinity Pool Access", "Underground Reserved Parking", "Clubhouse Membership Included"]
  },
  {
    id: 4,
    title: "Sushant Golf View Villa",
    location: "Sushant Golf City",
    priceVal: 35000000, // 3.5 Cr
    priceDisplay: "₹3.20 Cr - ₹3.60 Cr",
    type: "Buy",
    beds: "4 BHK",
    baths: "5 Baths",
    area: "5,400 Sq.Ft",
    image: "/images/listing_1.jpg",
    badge: "Elite Residence",
    description: "An expansive, ultra-luxury villa situated directly on the golf course boundary at Sushant Golf City. This design incorporates massive glass window partitions, high-end wooden panel highlights, solar backup grids, and an automated modular kitchen, providing unmatched comfort and prestige.",
    features: ["Direct Golf Border", "Solar Powered Systems", "Automated Kitchen Panels", "Private Home Theater Room", "Elevator Installed", "Triple Garage Spaces"]
  },
  {
    id: 5,
    title: "Hazratganj Executive Office Suite",
    location: "Hazratganj",
    priceVal: 85000, // 85k / mo
    priceDisplay: "₹80k - ₹90k / mo",
    type: "Commercial",
    beds: "Commercial",
    baths: "3rd Floor",
    area: "1,200 Sq.Ft",
    image: "/images/listing_2.jpg",
    badge: "Corporate Office",
    description: "A fully furnished corporate office suite situated in an A-grade commercial complex in Hazratganj. Ready to occupy with 15 workstations, 2 executive cabins, a conference room, pantry, and high-speed fiber internet infrastructure.",
    features: ["Furnished Workstations", "Executive Glass Cabins", "High-Speed Fiber Ready", "Dedicated Reception Area", "24/7 Security & Lifts", "Power Backup Setup"]
  },
  {
    id: 6,
    title: "Gomti Nagar Heights Flat",
    location: "Gomti Nagar",
    priceVal: 9500000, // 95 L
    priceDisplay: "₹90 L - ₹1.05 Cr",
    type: "Rent",
    beds: "3 BHK",
    baths: "3 Baths",
    area: "1,850 Sq.Ft",
    image: "/images/listing_3.jpg",
    badge: "High-Rise Comfort",
    description: "A beautifully maintained high-floor apartment in a premium Gomti Nagar high-rise complex. Boasts excellent natural ventilation, multiple balconies with city skyline views, modular wardrobes, and a highly secure family environment.",
    features: ["Multiple Balconies", "City Skyline Views", "Modular Wardrobes Fitted", "Gated Security Guards", "Gym & Playground Access", "Dedicated Gas Pipeline"]
  }
];

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Read initial query values
  const typeFilter = searchParams.get('type') || 'All';
  const locationFilter = searchParams.get('location') || 'All';
  const priceFilter = searchParams.get('price') || 'All';
  const bedsFilter = searchParams.get('beds') || 'All';
  const [sortOrder, setSortOrder] = useState('Default');

  // Filter listings
  const filteredListings = allListings.filter((item) => {
    // 1. Type
    if (typeFilter !== 'All' && item.type !== typeFilter) return false;
    
    // 2. Location
    if (locationFilter !== 'All' && item.location !== locationFilter) return false;
    
    // 3. Bedrooms / Beds Spec
    if (bedsFilter !== 'All') {
      if (bedsFilter === 'Commercial' && item.beds !== 'Commercial') return false;
      if (bedsFilter === '3 BHK' && item.beds !== '3 BHK') return false;
      if (bedsFilter === '4 BHK' && item.beds !== '4 BHK') return false;
    }

    // 4. Price range buckets
    if (priceFilter !== 'All') {
      if (priceFilter === 'Under 1 Cr' && item.priceVal >= 10000000) return false;
      if (priceFilter === '1 Cr - 2 Cr' && (item.priceVal < 10000000 || item.priceVal > 20000000)) return false;
      if (priceFilter === 'Over 2 Cr' && item.priceVal <= 20000000) return false;
      if (priceFilter === 'Commercial Lease' && item.type !== 'Commercial') return false;
    }

    return true;
  });

  // Sort listings
  const sortedListings = [...filteredListings].sort((a, b) => {
    if (sortOrder === 'LowToHigh') {
      return a.priceVal - b.priceVal;
    } else if (sortOrder === 'HighToLow') {
      return b.priceVal - a.priceVal;
    }
    return 0; // Default
  });

  const updateFilters = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === 'All') {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };

  return (
    <div className="properties-page page-offset">
      {/* Page Banner */}
      <section className="page-banner">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span style={{ color: 'var(--accent-secondary)' }}>Properties</span>
          </div>
          <h1 style={{ marginTop: '0.8rem' }}>Property Collection</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Explore our catalog of verified premium properties in Lucknow's growth corridors.</p>
        </div>
      </section>

      {/* Main Catalog */}
      <section className="section" style={{ paddingTop: '4rem' }}>
        <div className="container">
          
          {/* Filters Bar */}
          <div className="filter-container reveal visible">
            <div className="filter-grid">
              
              {/* Type Filter */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label style={{ fontSize: '0.75rem' }}>Property Type</label>
                <select 
                  className="form-control" 
                  value={typeFilter} 
                  onChange={(e) => updateFilters('type', e.target.value)}
                >
                  <option value="All">All Types</option>
                  <option value="Buy">Premium Buy</option>
                  <option value="Rent">Rent & Lease</option>
                  <option value="Commercial">Commercial Spaces</option>
                </select>
              </div>

              {/* Location Filter */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label style={{ fontSize: '0.75rem' }}>Location / Area</label>
                <select 
                  className="form-control" 
                  value={locationFilter} 
                  onChange={(e) => updateFilters('location', e.target.value)}
                >
                  <option value="All">All Locations</option>
                  <option value="Gomti Nagar">Gomti Nagar</option>
                  <option value="Hazratganj">Hazratganj</option>
                  <option value="Sushant Golf City">Sushant Golf City</option>
                </select>
              </div>

              {/* Price Filter */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label style={{ fontSize: '0.75rem' }}>Budget Range</label>
                <select 
                  className="form-control" 
                  value={priceFilter} 
                  onChange={(e) => updateFilters('price', e.target.value)}
                >
                  <option value="All">All Budgets</option>
                  <option value="Under 1 Cr">Under ₹1.00 Cr</option>
                  <option value="1 Cr - 2 Cr">₹1.00 Cr - ₹2.00 Cr</option>
                  <option value="Over 2 Cr">Over ₹2.00 Cr</option>
                  <option value="Commercial Lease">Commercial Monthly Rent</option>
                </select>
              </div>

              {/* Beds Filter */}
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label style={{ fontSize: '0.75rem' }}>Bedrooms / Size</label>
                <select 
                  className="form-control" 
                  value={bedsFilter} 
                  onChange={(e) => updateFilters('beds', e.target.value)}
                >
                  <option value="All">Any Size</option>
                  <option value="3 BHK">3 BHK Flat</option>
                  <option value="4 BHK">4 BHK Villa</option>
                  <option value="Commercial">Commercial Retail/Office</option>
                </select>
              </div>

            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-light)', flexWrap: 'wrap', gap: '1rem' }}>
              <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                Showing {sortedListings.length} Premium Options
              </span>

              {/* Sorting */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Sort By:</label>
                <select 
                  className="form-control" 
                  style={{ width: '180px', padding: '0.5rem 1rem' }}
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                >
                  <option value="Default">Our Curation</option>
                  <option value="LowToHigh">Price: Low to High</option>
                  <option value="HighToLow">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Listings Grid */}
          {sortedListings.length > 0 ? (
            <div className="listings-grid reveal visible">
              {sortedListings.map((item) => (
                <div key={item.id} className="listing-card">
                  <div className="listing-img-wrapper">
                    <img src={item.image} alt={item.title} loading="lazy" />
                    <span className="listing-badge">{item.badge}</span>
                    <span className="listing-badge-sample">Sample Content</span>
                  </div>
                  <div className="listing-details">
                    <div className="listing-price-row">
                      <span className="listing-price">{item.priceDisplay}</span>
                      <span className="listing-type">{item.type}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <div className="listing-location">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                      <span>{item.location}, Lucknow</span>
                    </div>
                    
                    <div className="listing-specs">
                      <div className="listing-spec-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>
                        <span>{item.beds}</span>
                      </div>
                      <div className="listing-spec-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
                        <span>{item.baths}</span>
                      </div>
                      <div className="listing-spec-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect></svg>
                        <span>{item.area}</span>
                      </div>
                    </div>

                    <Link to={`/properties/${item.id}`} className="btn btn-gold" style={{ width: '100%', marginTop: '1.2rem', padding: '0.8rem', textAlign: 'center' }}>
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '5rem 2rem', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius-lg)', border: '1px dashed var(--border-medium)' }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="1.5" style={{ marginBottom: '1.5rem' }}>
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
              <h3 style={{ color: 'var(--accent-primary)', marginBottom: '0.8rem' }}>No Listings Found</h3>
              <p style={{ color: 'var(--text-secondary)', maxWidth: '450px', margin: '0 auto 1.5rem auto' }}>
                We have off-market opportunities and offline private directories that match your search. Get in touch with our team directly.
              </p>
              <Link to="/contact" className="btn btn-primary">Connect with an Advisor</Link>
            </div>
          )}

        </div>
      </section>
    </div>
  );
}
