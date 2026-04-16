import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const ProviderDetail = ({ onBook }) => {
  const navigate = useNavigate();
  const { id } = useParams();

  // Mock provider data - in a real app, this would come from an API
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
    }
  ];

  const provider = providers.find(p => p.id === parseInt(id));
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    service: '',
    quantity: '1',
    specialRequests: '',
    address: ''
  });

  const [bookingSubmitted, setBookingSubmitted] = useState(false);

  if (!provider) {
    return (
      <div className="provider-detail-page">
        <p>Please select a provider first.</p>
        <button onClick={() => navigate('/providers')}>Back to Providers</button>
      </div>
    );
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBookingData({ ...bookingData, [name]: value });
  };

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    if (bookingData.date && bookingData.time && bookingData.service && bookingData.address) {
      onBook({
        ...bookingData,
        providerName: provider.name,
        providerId: provider.id
      });
      setBookingSubmitted(true);
      setTimeout(() => navigate('/dashboard'), 2000);
    } else {
      alert('Please fill in all required fields');
    }
  };

  if (bookingSubmitted) {
    return (
      <div className="booking-success">
        <div className="success-message">
          <p className="success-icon">✓</p>
          <h2>Booking Confirmed!</h2>
          <p>Your service request has been submitted to {provider.name}</p>
          <p>You will receive a confirmation shortly. Redirecting to your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="provider-detail-page">
      <button className="back-btn" onClick={() => navigate('/providers')}>← Back to Providers</button>

      <div className="provider-detail-container">
        {/* Provider Header */}
        <div className="provider-detail-header">
          <div className="provider-detail-image">{provider.image}</div>
          <div className="provider-detail-info">
            <h1>{provider.name}</h1>
            <div className="rating-section">
              <span className="stars">{'⭐'.repeat(Math.floor(provider.rating))}</span>
              <span className="rating">{provider.rating} ({provider.reviews} reviews)</span>
            </div>
            <p className="location">📍 {provider.location}</p>
            <p className="experience">💼 {provider.experience} of experience</p>
          </div>
        </div>

        <div className="provider-content">
          {/* Left Column - About Provider */}
          <div className="provider-about">
            <h2>About This Provider</h2>
            <p className="about-text">
              {provider.name} is a trusted laundry service provider with a proven track record of delivering excellent results. Our team of professionals uses only premium quality detergents and equipment to ensure your clothes are perfectly cleaned and cared for.
            </p>

            <h3>Services Offered</h3>
            <div className="services-offered">
              {provider.services.map((service, idx) => (
                <div key={idx} className="service-item">
                  <span className="check-mark">✓</span>
                  <span>{service}</span>
                </div>
              ))}
            </div>

            <h3>Why Choose Us?</h3>
            <ul className="features-list">
              <li>Professional and experienced team</li>
              <li>Premium quality detergents and equipment</li>
              <li>Timely service delivery</li>
              <li>Customer satisfaction guaranteed</li>
              <li>Eco-friendly cleaning solutions</li>
              <li>Pickup and delivery available</li>
            </ul>

            <h3>Customer Reviews</h3>
            <div className="reviews-section">
              <div className="review">
                <div className="review-header">
                  <span className="review-stars">⭐⭐⭐⭐⭐</span>
                  <span className="review-author">John D.</span>
                </div>
                <p>"Excellent service! My clothes look amazing. Highly recommended!"</p>
              </div>
              <div className="review">
                <div className="review-header">
                  <span className="review-stars">⭐⭐⭐⭐⭐</span>
                  <span className="review-author">Sarah M.</span>
                </div>
                <p>"Fast, reliable, and affordable. Will definitely use again!"</p>
              </div>
            </div>
          </div>

          {/* Right Column - Booking Form */}
          <div className="booking-section">
            <h2>Book a Service</h2>
            <form onSubmit={handleSubmitBooking} className="booking-form">
              <div className="form-group">
                <label htmlFor="date">Pickup Date *</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={bookingData.date}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="time">Pickup Time *</label>
                <input
                  type="time"
                  id="time"
                  name="time"
                  value={bookingData.time}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="service">Select Service *</label>
                <select
                  id="service"
                  name="service"
                  value={bookingData.service}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">-- Choose a service --</option>
                  {provider.services.map((service, idx) => (
                    <option key={idx} value={service}>{service}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="quantity">Quantity (kg) *</label>
                <input
                  type="number"
                  id="quantity"
                  name="quantity"
                  value={bookingData.quantity}
                  onChange={handleInputChange}
                  min="1"
                  max="100"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="address">Pickup Address *</label>
                <textarea
                  id="address"
                  name="address"
                  value={bookingData.address}
                  onChange={handleInputChange}
                  placeholder="Enter your full address"
                  rows="3"
                  required
                ></textarea>
              </div>

              <div className="form-group">
                <label htmlFor="specialRequests">Special Requests</label>
                <textarea
                  id="specialRequests"
                  name="specialRequests"
                  value={bookingData.specialRequests}
                  onChange={handleInputChange}
                  placeholder="Any special instructions?"
                  rows="3"
                ></textarea>
              </div>

              <div className="price-estimate">
                <p><strong>Estimated Cost:</strong></p>
                <p className="price">Quantity: {bookingData.quantity} kg</p>
                <p className="total">Total: ~${bookingData.quantity * 10} (Est.)</p>
              </div>

              <button type="submit" className="submit-btn">Confirm Booking</button>
            </form>

            <div className="booking-support">
              <p>Need help? <strong>Call: 1-800-WASH-911</strong></p>
              <p>Available 24/7 for support</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProviderDetail;
