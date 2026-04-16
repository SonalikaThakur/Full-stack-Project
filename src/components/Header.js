import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Header = ({ isLoggedIn, setIsLoggedIn, userData, userType }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('/');
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>🧺 WashConnector</h1>
          <p className="tagline">Your trusted laundry service partner</p>
        </div>

        <nav className="navbar">
          <button className="nav-link" onClick={() => navigate('/')}>Home</button>
          <button className="nav-link" onClick={() => navigate('/services')}>Services</button>
          {userType === 'user' && !isLoggedIn && (
            <button className="nav-link" onClick={() => navigate('/providers')}>Providers</button>
          )}

          {isLoggedIn ? (
            <>
              <span className="user-badge">
                {userType === 'provider' ? '🏢' : '👤'} {userData.name}
              </span>
              <button className="nav-link" onClick={() => navigate('/dashboard')}>
                {userType === 'provider' ? 'My Orders' : 'My Bookings'}
              </button>
              <button className="nav-link logout-btn" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <button className="nav-link login-btn" onClick={() => navigate('/login')}>Login</button>
              <button className="nav-link register-btn" onClick={() => navigate('/register')}>Register</button>
            </>
          )}
        </nav>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          ☰
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <button className="mobile-link" onClick={() => { navigate('/'); setMenuOpen(false); }}>Home</button>
          <button className="mobile-link" onClick={() => { navigate('/services'); setMenuOpen(false); }}>Services</button>
          {userType === 'user' && !isLoggedIn && (
            <button className="mobile-link" onClick={() => { navigate('/providers'); setMenuOpen(false); }}>Providers</button>
          )}
          {isLoggedIn ? (
            <>
              <button className="mobile-link" onClick={() => { navigate('/dashboard'); setMenuOpen(false); }}>
                {userType === 'provider' ? 'My Orders' : 'My Bookings'}
              </button>
              <button className="mobile-link logout-btn" onClick={() => { handleLogout(); setMenuOpen(false); }}>Logout</button>
            </>
          ) : (
            <>
              <button className="mobile-link login-btn" onClick={() => { navigate('/login'); setMenuOpen(false); }}>Login</button>
              <button className="mobile-link register-btn" onClick={() => { navigate('/register'); setMenuOpen(false); }}>Register</button>
            </>
          )}
        </div>
      )}
    
        <div className="mobile-menu">
          <button className="mobile-link" onClick={() => { navigate('/'); setMenuOpen(false); }}>Home</button>
          <button className="mobile-link" onClick={() => { navigate('/services'); setMenuOpen(false); }}>Services</button>
          {userType === 'user' && !isLoggedIn && (
            <button className="mobile-link" onClick={() => { navigate('/providers'); setMenuOpen(false); }}>Providers</button>
          )}
          {isLoggedIn ? (
            <>
              <button className="mobile-link" onClick={() => { navigate('/dashboard'); setMenuOpen(false); }}>
                {userType === 'provider' ? 'My Orders' : 'My Bookings'}
              </button>
              <button className="mobile-link logout-btn" onClick={() => { handleLogout(); setMenuOpen(false); }}>Logout</button>
            </>
          ) : (
            <>
              <button className="mobile-link login-btn" onClick={() => { navigate('/login'); setMenuOpen(false); }}>Login</button>
              <button className="mobile-link register-btn" onClick={() => { navigate('/register'); setMenuOpen(false); }}>Register</button>
            </>
          )}
        </div>
    </header>
  );
};

export default Header; 
