import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = ({ setIsLoggedIn, setUserData, setUserType }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('user');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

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

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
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
        setLoginSuccess(true);

        // Set user data and type
        const name = formData.email.split('@')[0];
        setUserData({
          name: name.charAt(0).toUpperCase() + name.slice(1),
          email: formData.email,
          phone: '',
          type: activeTab
        });
        setUserType(activeTab);
        setIsLoggedIn(true);

        // Redirect after success
        setTimeout(() => {
          navigate('/');
          setLoginSuccess(false);
        }, 1500);
      }, 1500);
    } else {
      setErrors(newErrors);
    }
  };

  if (loginSuccess) {
    return (
      <div className="auth-success">
        <div className="success-box">
          <p className="success-icon">✓</p>
          <h2>Login Successful!</h2>
          <p>Welcome back! Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-box">
          <div className="auth-header">
            <h1>Welcome Back</h1>
            <p>Sign in to your account</p>
          </div>

          <div className="auth-tabs">
            <button
              className={`auth-tab ${activeTab === 'user' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('user');
                setErrors({});
              }}
            >
              👤 User Login
            </button>
            <button
              className={`auth-tab ${activeTab === 'provider' ? 'active' : ''}`}
              onClick={() => {
                setActiveTab('provider');
                setErrors({});
              }}
            >
              🏢 Provider Login
            </button>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                className={errors.email ? 'input-error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                className={errors.password ? 'input-error' : ''}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-group checkbox">
              <input
                type="checkbox"
                id="rememberMe"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleInputChange}
              />
              <label htmlFor="rememberMe">Remember me</label>
            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Don't have an account?{' '}
              <button
                className="link-btn"
                onClick={() => navigate('/register')}
              >
                Register here
              </button>
            </p>
            <button className="link-btn forgot-link">Forgot Password?</button>
          </div>

          {activeTab === 'provider' && (
            <div className="provider-note">
              <p className="note-icon">ℹ️</p>
              <p>Service providers need to be verified before accessing the full platform. Check your email for verification instructions.</p>
            </div>
          )}
        </div>

        <div className="auth-illustration">
          <div className="illustration">
            {activeTab === 'user' ? (
              <>
                <p className="big-icon">👤</p>
                <h3>User Access</h3>
                <p>Book laundry services and track your orders</p>
              </>
            ) : (
              <>
                <p className="big-icon">🏢</p>
                <h3>Provider Access</h3>
                <p>Manage your service offerings and orders</p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
