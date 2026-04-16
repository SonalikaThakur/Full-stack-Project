import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = ({ setIsLoggedIn, setUserData, setUserType }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('user');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    businessName: '',
    businessType: '',
    businessAddress: '',
    agreeTerms: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [registerSuccess, setRegisterSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
    // Clear error for this field
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (activeTab === 'user') {
      if (!formData.firstName) newErrors.firstName = 'First name is required';
      if (!formData.lastName) newErrors.lastName = 'Last name is required';
      if (!formData.email) {
        newErrors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email is invalid';
      }
      if (!formData.phone) {
        newErrors.phone = 'Phone is required';
      } else if (!/^[\d\-\+\(\)\s]{10,}$/.test(formData.phone.replace(/\s/g, ''))) {
        newErrors.phone = 'Phone number is invalid';
      }
    } else {
      if (!formData.businessName) newErrors.businessName = 'Business name is required';
      if (!formData.businessType) newErrors.businessType = 'Business type is required';
      if (!formData.email) {
        newErrors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email is invalid';
      }
      if (!formData.phone) {
        newErrors.phone = 'Phone is required';
      } else if (!/^[\d\-\+\(\)\s]{10,}$/.test(formData.phone.replace(/\s/g, ''))) {
        newErrors.phone = 'Phone number is invalid';
      }
      if (!formData.businessAddress) newErrors.businessAddress = 'Business address is required';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the terms';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();

    if (Object.keys(newErrors).length === 0) {
      setIsLoading(true);
      // Simulate API call
      setTimeout(() => {
        setIsLoading(false);
        setRegisterSuccess(true);

        // Set user data
        const name = activeTab === 'user'
          ? `${formData.firstName} ${formData.lastName}`
          : formData.businessName;

        setUserData({
          name: name,
          email: formData.email,
          phone: formData.phone,
          type: activeTab,
          businessType: activeTab === 'provider' ? formData.businessType : null
        });
        setUserType(activeTab);
        setIsLoggedIn(true);

        // Redirect after success
        setTimeout(() => {
          navigate('/');
          setRegisterSuccess(false);
        }, 1500);
      }, 1500);
    } else {
      setErrors(newErrors);
    }
  };

  if (registerSuccess) {
    return (
      <div className="auth-success">
        <div className="success-box">
          <p className="success-icon">✓</p>
          <h2>Registration Successful!</h2>
          <p>Welcome! {activeTab === 'provider' ? 'Your account is pending verification.' : 'Your account is ready to use.'}</p>
          <p>Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-box wider">
          <div className="auth-header">
            <h1>Create Account</h1>
            <p>Join WashConnector as a {activeTab === 'user' ? 'User' : 'Service Provider'}</p>
          </div>

          <div className="auth-tabs">
            <button
              className={`auth-tab ${activeTab === 'user' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('user');
                setErrors({});
              }}
            >
              👤 User Registration
            </button>
            <button
              className={`auth-tab ${activeTab === 'provider' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('provider');
                setErrors({});
              }}
            >
              🏢 Provider Registration
            </button>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {activeTab === 'user' ? (
              <>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="John"
                      className={errors.firstName ? 'input-error' : ''}
                    />
                    {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">Last Name</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Doe"
                      className={errors.lastName ? 'input-error' : ''}
                    />
                    {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="form-group">
                  <label htmlFor="businessName">Business Name</label>
                  <input
                    type="text"
                    id="businessName"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleInputChange}
                    placeholder="Your Business Name"
                    className={errors.businessName ? 'input-error' : ''}
                  />
                  {errors.businessName && <span className="error-message">{errors.businessName}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="businessType">Business Type</label>
                  <select
                    id="businessType"
                    name="businessType"
                    value={formData.businessType}
                    onChange={handleInputChange}
                    className={errors.businessType ? 'input-error' : ''}
                  >
                    <option value="">-- Select Business Type --</option>
                    <option value="laundry">General Laundry Service</option>
                    <option value="dry-cleaning">Dry Cleaning</option>
                    <option value="specialty">Specialty Cleaning</option>
                    <option value="express">Express Laundry</option>
                    <option value="eco">Eco-Friendly Laundry</option>
                  </select>
                  {errors.businessType && <span className="error-message">{errors.businessType}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="businessAddress">Business Address</label>
                  <textarea
                    id="businessAddress"
                    name="businessAddress"
                    value={formData.businessAddress}
                    onChange={handleInputChange}
                    placeholder="Enter your business address"
                    rows="2"
                    className={errors.businessAddress ? 'input-error' : ''}
                  ></textarea>
                  {errors.businessAddress && <span className="error-message">{errors.businessAddress}</span>}
                </div>
              </>
            )}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="your@email.com"
                className={errors.email ? 'input-error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="(123) 456-7890"
                className={errors.phone ? 'input-error' : ''}
              />
              {errors.phone && <span className="error-message">{errors.phone}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="At least 6 characters"
                  className={errors.password ? 'input-error' : ''}
                />
                {errors.password && <span className="error-message">{errors.password}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input
                  type="password"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Confirm your password"
                  className={errors.confirmPassword ? 'input-error' : ''}
                />
                {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
              </div>
            </div>

            <div className="form-group checkbox">
              <input
                type="checkbox"
                id="agreeTerms"
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleInputChange}
              />
              <label htmlFor="agreeTerms">
                I agree to the Terms & Conditions and Privacy Policy
              </label>
              {errors.agreeTerms && <span className="error-message">{errors.agreeTerms}</span>}
            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={isLoading}
            >
              {isLoading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Already have an account?{' '}
              <button
                className="link-btn"
                onClick={() => navigate('/login')}
              >
                Sign in here
              </button>
            </p>
          </div>
        </div>

        <div className="auth-illustration">
          <div className="illustration">
            {activeTab === 'user' ? (
              <>
                <p className="big-icon">👤</p>
                <h3>Join as a User</h3>
                <p>Book quality laundry services easily</p>
                <ul className="benefits-list">
                  <li>✓ Fast booking</li>
                  <li>✓ Track orders</li>
                  <li>✓ Secure payments</li>
                </ul>
              </>
            ) : (
              <>
                <p className="big-icon">🏢</p>
                <h3>Join as Provider</h3>
                <p>Grow your laundry business</p>
                <ul className="benefits-list">
                  <li>✓ Reach more customers</li>
                  <li>✓ Manage online</li>
                  <li>✓ Get verified badge</li>
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
