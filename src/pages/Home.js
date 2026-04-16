import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  const features = [
    { icon: '⚡', title: 'Fast Service', description: 'Quick pickup and delivery' },
    { icon: '✓', title: 'Verified Providers', description: 'Trusted and professional cleaners' },
    { icon: '💰', title: 'Best Prices', description: 'Competitive rates guaranteed' },
    { icon: '🛡️', title: 'Safe & Secure', description: 'Your items are protected' }
  ];

  const services = [
    { id: 1, name: 'Cloth Washing', icon: '👕', desc: 'Professional cloth washing service' },
    { id: 2, name: 'Ironing', icon: '👔', desc: 'Expert ironing for perfect results' },
    { id: 3, name: 'Dry Cleaning', icon: '✨', desc: 'Delicate fabric dry cleaning' },
    { id: 4, name: 'Stain Removal', icon: '🧽', desc: 'Tough stain removal service' },
    { id: 5, name: 'Shoe Cleaning', icon: '👟', desc: 'Shoe and footwear cleaning' },
    { id: 6, name: 'Bulk Washing', icon: '📦', desc: 'Large quantity washing service' }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Your Laundry, Our Responsibility</h1>
          <p>Connect with professional laundry service providers in your area. Fast, reliable, and affordable.</p>
          <button className="cta-button" onClick={() => navigate('/providers')}>
            Find a Provider
          </button>
        </div>
        <div className="hero-image">
          <div className="hero-icon">🧺✨</div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <h2>Our Services</h2>
        <div className="services-grid">
          {services.map(service => (
            <div key={service.id} className="service-card" onClick={() => navigate('/services')}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.name}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2>Why Choose WashConnector?</h2>
        <div className="features-grid">
          {features.map((feature, idx) => (
            <div key={idx} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="cta-section">
        <h2>Ready to Get Started?</h2>
        <p>Book a professional laundry service provider today!</p>
        <button className="cta-button large" onClick={() => navigate('/providers')}>
          Explore Providers
        </button>
      </section>
    </div>
  );
};

export default Home;
