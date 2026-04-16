import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Providers = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [ratingFilter, setRatingFilter] = useState(0);
  const [sortBy, setSortBy] = useState('rating');

  const providers = [
    {
      id: 1,
      name: 'QuickWash Pro',
      rating: 4.8,
      reviews: 240,
      services: ['Washing', 'Ironing', 'Dry Cleaning'],
      image: '👔',
      price: 'Affordable',
      experience: '5 years',
      availability: 'Available Today',
      location: 'Downtown'
    },
    {
      id: 2,
      name: 'Clean Dream Laundry',
      rating: 4.6,
      reviews: 185,
      services: ['Washing', 'Stain Removal'],
      image: '👕',
      price: 'Budget-Friendly',
      experience: '7 years',
      availability: 'Available Today',
      location: 'North Side'
    },
    {
      id: 3,
      name: 'Premium Dry Cleaners',
      rating: 4.9,
      reviews: 312,
      services: ['Dry Cleaning', 'Jacket Cleaning', 'Premium Fabrics'],
      image: '✨',
      price: 'Premium',
      experience: '12 years',
      availability: 'Available Tomorrow',
      location: 'City Center'
    },
    {
      id: 4,
      name: 'Express Laundry Hub',
      rating: 4.5,
      reviews: 156,
      services: ['Washing', 'Ironing', 'Express Service'],
      image: '⚡',
      price: 'Moderate',
      experience: '3 years',
      availability: 'Available Today',
      location: 'West End'
    },
    {
      id: 5,
      name: 'Fabric Care Specialists',
      rating: 4.7,
      reviews: 198,
      services: ['Dry Cleaning', 'Delicate Fabrics', 'Shoe Cleaning'],
      image: '🧣',
      price: 'Premium',
      experience: '8 years',
      availability: 'Available Today',
      location: 'South Bay'
    },
    {
      id: 6,
      name: 'Family Wash Center',
      rating: 4.4,
      reviews: 142,
      services: ['Bulk Washing', 'Ironing', 'Folding'],
      image: '👨‍👩‍👧‍👦',
      price: 'Budget-Friendly',
      experience: '4 years',
      availability: 'Available Today',
      location: 'Suburbs'
    },
    {
      id: 7,
      name: 'Deluxe Laundry Services',
      rating: 4.8,
      reviews: 267,
      services: ['All Services', 'Premium Care', 'Pickup & Delivery'],
      image: '👑',
      price: 'Premium',
      experience: '10 years',
      availability: 'Available Tomorrow',
      location: 'Downtown'
    },
    {
      id: 8,
      name: 'Eco Wash Laundry',
      rating: 4.6,
      reviews: 178,
      services: ['Eco-Friendly Washing', 'Sustainable Cleaning'],
      image: '🌿',
      price: 'Moderate',
      experience: '6 years',
      availability: 'Available Today',
      location: 'East Side'
    }
  ];

  const filteredProviders = providers
    .filter(p =>
      (p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.services.some(s => s.toLowerCase().includes(searchTerm.toLowerCase())) ||
        p.location.toLowerCase().includes(searchTerm.toLowerCase())) &&
      p.rating >= ratingFilter
    )
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'reviews') return b.reviews - a.reviews;
      return a.name.localeCompare(b.name);
    });

  return (
    <div className="providers-page">
      <div className="page-header">
        <h1>Find Service Providers</h1>
        <p>Connect with professional laundry service providers near you</p>
      </div>

      <div className="filters-section">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by name, service, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-controls">
          <div className="filter-group">
            <label>Minimum Rating:</label>
            <select value={ratingFilter} onChange={(e) => setRatingFilter(parseFloat(e.target.value))}>
              <option value={0}>All Ratings</option>
              <option value={4}>4+ Stars</option>
              <option value={4.5}>4.5+ Stars</option>
              <option value={4.7}>4.7+ Stars</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Sort By:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="rating">Highest Rating</option>
              <option value="reviews">Most Reviews</option>
              <option value="name">Name (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="results-info">
        <p>Found {filteredProviders.length} provider(s)</p>
      </div>

      <div className="providers-grid">
        {filteredProviders.map(provider => (
          <div key={provider.id} className="provider-card">
            <div className="provider-header">
              <div className="provider-image">{provider.image}</div>
              <div className="provider-rating">
                <span className="stars">{'⭐'.repeat(Math.floor(provider.rating))}</span>
                <span className="rating-number">{provider.rating}</span>
                <span className="reviews">({provider.reviews})</span>
              </div>
            </div>

            <h3>{provider.name}</h3>

            <div className="provider-info">
              <p><strong>Experience:</strong> {provider.experience}</p>
              <p><strong>Location:</strong> {provider.location}</p>
              <p><strong>Price Range:</strong> {provider.price}</p>
              <p><strong>Status:</strong> <span className="status">{provider.availability}</span></p>
            </div>

            <div className="services-list">
              <p><strong>Services:</strong></p>
              <div className="service-tags">
                {provider.services.map((service, idx) => (
                  <span key={idx} className="service-tag">{service}</span>
                ))}
              </div>
            </div>

            <button
              className="view-btn"
              onClick={() => navigate(`/provider/${provider.id}`)}
            >
              View Details & Book
            </button>
          </div>
        ))}
      </div>

      {filteredProviders.length === 0 && (
        <div className="no-results">
          <p>No providers found matching your criteria. Try adjusting your search.</p>
        </div>
      )}
    </div>
  );
};

export default Providers;
