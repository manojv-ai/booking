import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: '',
    passengers: 1
  });

  const popularRoutes = [
    { from: 'Hyderabad', to: 'Visakhapatnam', price: '₹1,200' },
    { from: 'Visakhapatnam', to: 'Vijayawada', price: '₹900' },
    { from: 'Hyderabad', to: 'Vijayawada', price: '₹800' },
    { from: 'Hyderabad', to: 'Tirupati', price: '₹1,500' }
  ];

  const handleSearchChange = (e) => {
    const { name, value } = e.target;
    setSearchData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    alert(`Searching buses from ${searchData.from} to ${searchData.to} on ${searchData.date}`);
    // In real app, this would navigate to search results
  };

  const handleRouteClick = (route) => {
    setSearchData({
      from: route.from,
      to: route.to,
      date: '',
      passengers: 1
    });
  };

  return (
    <div className="dashboard-container">
      <Header />
      
      <main className="dashboard-main">
        {/* Welcome Section */}
        <section className="welcome-section">
          <div className="welcome-content">
            <h1>Welcome back, {user?.name || 'User'}! 👋</h1>
            <p className="welcome-subtitle">Ready for your next adventure?</p>
          </div>
        </section>

        {/* Search Section */}
        <section className="search-section">
          <div className="search-card">
            <h2>Find Your Perfect Bus</h2>
            <form className="search-form" onSubmit={handleSearchSubmit}>
              <div className="search-grid">
                {/* From Input */}
                <div className="form-group">
                  <label htmlFor="from" className="form-label">
                    <span className="label-icon">📍</span>
                    From
                  </label>
                  <input
                    type="text"
                    id="from"
                    name="from"
                    value={searchData.from}
                    onChange={handleSearchChange}
                    placeholder="Departure city"
                    className="form-input"
                  />
                </div>

                {/* To Input */}
                <div className="form-group">
                  <label htmlFor="to" className="form-label">
                    <span className="label-icon">🎯</span>
                    To
                  </label>
                  <input
                    type="text"
                    id="to"
                    name="to"
                    value={searchData.to}
                    onChange={handleSearchChange}
                    placeholder="Arrival city"
                    className="form-input"
                  />
                </div>

                {/* Date Input */}
                <div className="form-group">
                  <label htmlFor="date" className="form-label">
                    <span className="label-icon">📅</span>
                    Journey Date
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={searchData.date}
                    onChange={handleSearchChange}
                    className="form-input"
                  />
                </div>

                {/* Passengers Input */}
                <div className="form-group">
                  <label htmlFor="passengers" className="form-label">
                    <span className="label-icon">👥</span>
                    Passengers
                  </label>
                  <select
                    id="passengers"
                    name="passengers"
                    value={searchData.passengers}
                    onChange={handleSearchChange}
                    className="form-input"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>
                        {num} Passenger{num > 1 ? 's' : ''}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button type="submit" className="search-btn">
                <span>Search Buses</span>
                <span className="arrow">→</span>
              </button>
            </form>
          </div>
        </section>

        {/* Popular Routes Section */}
        <section className="popular-routes-section">
          <div className="section-header">
            <h2>Popular Routes</h2>
            <p>Quick book your favorite routes</p>
          </div>

          <div className="routes-grid">
            {popularRoutes.map((route, index) => (
              <div 
                key={index} 
                className="route-card"
                onClick={() => handleRouteClick(route)}
              >
                <div className="route-info">
                  <div className="cities">
                    <span className="from-city">{route.from}</span>
                    <span className="arrow">→</span>
                    <span className="to-city">{route.to}</span>
                  </div>
                  <div className="route-price">{route.price}</div>
                </div>
                <div className="route-actions">
                  <button className="quick-book-btn">Quick Book</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="quick-actions-section">
          <div className="actions-grid">
            <div className="action-card">
              <div className="action-icon">🎫</div>
              <h3>My Bookings</h3>
              <p>View and manage your trips</p>
            </div>
            <div className="action-card">
              <div className="action-icon">⭐</div>
              <h3>Offers</h3>
              <p>Special discounts and deals</p>
            </div>
            <div className="action-card">
              <div className="action-icon">ℹ️</div>
              <h3>Help Center</h3>
              <p>24/7 customer support</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;