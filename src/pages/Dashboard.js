import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = ({ bookings, userType }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all');
  const [cancelingId, setCancelingId] = useState(null);

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#FFA500';
      case 'confirmed': return '#4CAF50';
      case 'in-progress': return '#2196F3';
      case 'completed': return '#8BC34A';
      case 'cancelled': return '#f44336';
      default: return '#757575';
    }
  };

  const statusStyles = {
    'pending': 'status-pending',
    'confirmed': 'status-confirmed',
    'in-progress': 'status-in-progress',
    'completed': 'status-completed',
    'cancelled': 'status-cancelled'
  };

  const filteredBookings = activeTab === 'all'
    ? bookings
    : bookings.filter(b => b.status === activeTab);

  const handleCancel = (id) => {
    setCancelingId(null);
  };

  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === 'pending').length,
    completed: bookings.filter(b => b.status === 'completed').length,
    inProgress: bookings.filter(b => b.status === 'in-progress').length
  };

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>{userType === 'provider' ? 'Service Orders Management' : 'My Bookings Dashboard'}</h1>
        <p>{userType === 'provider' ? 'Track and manage customer orders' : 'Track and manage your laundry service bookings'}</p>
      </div>

      {/* Stats Section */}
      <div className="stats-section">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <p className="stat-label">Total {userType === 'provider' ? 'Orders' : 'Bookings'}</p>
            <p className="stat-value">{stats.total}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⏱️</div>
          <div className="stat-content">
            <p className="stat-label">Pending</p>
            <p className="stat-value">{stats.pending}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🔄</div>
          <div className="stat-content">
            <p className="stat-label">In Progress</p>
            <p className="stat-value">{stats.inProgress}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✓</div>
          <div className="stat-content">
            <p className="stat-label">Completed</p>
            <p className="stat-value">{stats.completed}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs-section">
        <button
          className={`tab ${activeTab === 'all' ? 'active' : ''}`}
          onClick={() => setActiveTab('all')}
        >
          All {userType === 'provider' ? 'Orders' : 'Bookings'}
        </button>
        <button
          className={`tab ${activeTab === 'pending' ? 'active' : ''}`}
          onClick={() => setActiveTab('pending')}
        >
          Pending
        </button>
        <button
          className={`tab ${activeTab === 'in-progress' ? 'active' : ''}`}
          onClick={() => setActiveTab('in-progress')}
        >
          In Progress
        </button>
        <button
          className={`tab ${activeTab === 'completed' ? 'active' : ''}`}
          onClick={() => setActiveTab('completed')}
        >
          Completed
        </button>
      </div>

      {/* Bookings List */}
      <div className="bookings-section">
        {filteredBookings.length === 0 ? (
          <div className="no-bookings">
            <p className="no-bookings-icon">📭</p>
            <h3>No {userType === 'provider' ? 'orders' : 'bookings'} yet</h3>
            <p>You don't have any {activeTab !== 'all' ? activeTab : ''} {userType === 'provider' ? 'orders' : 'bookings'}.</p>
            {userType !== 'provider' && (
              <button
                className="explore-btn"
                onClick={() => navigate('/providers')}
              >
                Explore Providers
              </button>
            )}
          </div>
        ) : (
          <div className="bookings-list">
            {filteredBookings.map((booking) => (
              <div key={booking.id} className="booking-card">
                <div className="booking-header">
                  <h3>{userType === 'provider' ? `Customer: ${booking.customerName || 'N/A'}` : booking.providerName}</h3>
                  <span className={`status-badge ${statusStyles[booking.status]}`}>
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                  </span>
                </div>

                <div className="booking-details">
                  <div className="detail-row">
                    <span className="detail-label">📦 Service:</span>
                    <span className="detail-value">{booking.service}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">⚖️ Quantity:</span>
                    <span className="detail-value">{booking.quantity} kg</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">📅 Date:</span>
                    <span className="detail-value">{booking.date}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">⏰ Time:</span>
                    <span className="detail-value">{booking.time}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">📍 Address:</span>
                    <span className="detail-value">{booking.address}</span>
                  </div>
                  {booking.specialRequests && (
                    <div className="detail-row">
                      <span className="detail-label">📝 Notes:</span>
                      <span className="detail-value">{booking.specialRequests}</span>
                    </div>
                  )}
                </div>

                <div className="booking-actions">
                  {userType === 'provider' ? (
                    <>
                      {booking.status === 'pending' && (
                        <>
                          <button className="action-btn confirm-btn">Accept Order</button>
                          <button className="action-btn cancel-btn">Decline Order</button>
                        </>
                      )}
                      {booking.status === 'confirmed' && (
                        <button className="action-btn confirm-btn">Mark In Progress</button>
                      )}
                      {booking.status === 'in-progress' && (
                        <button className="action-btn confirm-btn">Mark Completed</button>
                      )}
                      {booking.status === 'completed' && (
                        <button className="action-btn review-btn">View Customer Review</button>
                      )}
                    </>
                  ) : (
                    <>
                      {booking.status === 'pending' && (
                        <>
                          <button className="action-btn confirm-btn">Confirm with Provider</button>
                          {cancelingId === booking.id ? (
                            <div className="confirm-cancel">
                              <p>Are you sure?</p>
                              <button
                                className="action-btn cancel-confirm"
                                onClick={() => handleCancel(booking.id)}
                              >
                                Yes, Cancel
                              </button>
                              <button
                                className="action-btn cancel-no"
                                onClick={() => setCancelingId(null)}
                              >
                                No, Keep
                              </button>
                            </div>
                          ) : (
                            <button
                              className="action-btn cancel-btn"
                              onClick={() => setCancelingId(booking.id)}
                            >
                              Cancel Booking
                            </button>
                          )}
                        </>
                      )}
                      {booking.status === 'in-progress' && (
                        <button className="action-btn track-btn">Track Status</button>
                      )}
                      {booking.status === 'completed' && (
                        <>
                          <button className="action-btn review-btn">Leave Review</button>
                          <button
                            className="action-btn rebook-btn"
                            onClick={() => navigate('/providers')}
                          >
                            Book Again
                          </button>
                        </>
                      )}
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;