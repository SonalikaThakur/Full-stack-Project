import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Services = () => {
  const navigate = useNavigate();
  const [selectedFilter, setSelectedFilter] = useState('all');

  const allServices = [
    {
      id: 1,
      name: 'Cloth Washing',
      icon: '👕',
      description: 'Professional washing for all types of clothing',
      price: '$5-15 per kg',
      category: 'washing',
      details: 'Gentle, professional washing with premium detergents'
    },
    {
      id: 2,
      name: 'Ironing',
      icon: '👔',
      description: 'Expert ironing service for perfect presentation',
      price: '$2-5 per item',
      category: 'finishing',
      details: 'Professional pressing and folding service'
    },
    {
      id: 3,
      name: 'Dry Cleaning',
      icon: '✨',
      description: 'Delicate fabric and special garment cleaning',
      price: '$8-20 per item',
      category: 'dry-clean',
      details: 'Specialized care for delicate and premium fabrics'
    },
    {
      id: 4,
      name: 'Stain Removal',
      icon: '🧽',
      description: 'Remove tough stains and restore clothes',
      price: '$3-10 per item',
      category: 'special',
      details: 'Expert stain treatment for all fabric types'
    },
    {
      id: 5,
      name: 'Shoe Cleaning',
      icon: '👟',
      description: 'Clean and restore your favorite shoes',
      price: '$5-15 per pair',
      category: 'special',
      details: 'Professional shoe cleaning and restoration'
    },
    {
      id: 6,
      name: 'Bulk Washing',
      icon: '📦',
      description: 'Large quantity washing for families',
      price: '$30-60 per load',
      category: 'washing',
      details: 'Discounted rates for large quantities'
    },
    {
      id: 7,
      name: 'Express Service',
      icon: '⚡',
      description: 'Same-day service for urgent cleaning needs',
      price: '+20% service charge',
      category: 'special',
      details: 'Fast track service for urgent requirements'
    },
    {
      id: 8,
      name: 'Jacket Cleaning',
      icon: '🧥',
      description: 'Specialized jacket and coat cleaning',
      price: '$15-25 each',
      category: 'dry-clean',
      details: 'Professional cleaning for winter wear'
    }
  ];

  const filteredServices = selectedFilter === 'all'
    ? allServices
    : allServices.filter(s => s.category === selectedFilter);

  return (
    <div className="services-page">
      <div className="page-header">
        <h1>Our Laundry Services</h1>
        <p>Choose from our wide range of professional laundry services</p>
      </div>

      <div className="filter-section">
        <button
          className={`filter-btn ${selectedFilter === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedFilter('all')}
        >
          All Services
        </button>
        <button
          className={`filter-btn ${selectedFilter === 'washing' ? 'active' : ''}`}
          onClick={() => setSelectedFilter('washing')}
        >
          Washing
        </button>
        <button
          className={`filter-btn ${selectedFilter === 'finishing' ? 'active' : ''}`}
          onClick={() => setSelectedFilter('finishing')}
        >
          Finishing
        </button>
        <button
          className={`filter-btn ${selectedFilter === 'dry-clean' ? 'active' : ''}`}
          onClick={() => setSelectedFilter('dry-clean')}
        >
          Dry Cleaning
        </button>
        <button
          className={`filter-btn ${selectedFilter === 'special' ? 'active' : ''}`}
          onClick={() => setSelectedFilter('special')}
        >
          Special Services
        </button>
      </div>

      <div className="services-grid-large">
        {filteredServices.map(service => (
          <div key={service.id} className="service-card-large">
            <div className="service-card-icon">{service.icon}</div>
            <h3>{service.name}</h3>
            <p className="service-desc">{service.description}</p>
            <p className="service-detail">{service.details}</p>
            <p className="service-price">{service.price}</p>
            <button
              className="service-select-btn"
              onClick={() => navigate('/providers')}
            >
              Find Providers
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
