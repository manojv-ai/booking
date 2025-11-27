import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import '../styles/Home.css';

const Home = () => {
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: '',
    passengers: 1
  });
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

 const popularCities = [
    // Telangana & Andhra Pradesh Cities
    'Hyderabad', 'Visakhapatnam', 'Vijayawada', 'Guntur', 'Tirupati',
    'Warangal', 'Nizamabad', 'Kurnool', 'Nellore', 'Rajahmundry',
    'Karimnagar', 'Khammam', 'Mahbubnagar', 'Medak', 'Nalgonda',
    'Rangareddy', 'Adilabad', 'Anantapur', 'Chittoor', 'Kadapa',
    'Srikakulam', 'Vizianagaram', 'Kakinada', 'Eluru', 'Ongole',
    
    // Major Metropolitan Cities
    'Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata',
    'Pune', 'Ahmedabad', 'Jaipur', 'Surat', 'Lucknow',
    
    // Other Important Cities
    'Nagpur', 'Indore', 'Bhopal', 'Patna', 'Vadodara',
    'Coimbatore', 'Kochi', 'Thiruvananthapuram', 'Mysore', 'Madurai',
    
    // Cities from popularRoutes that were missing
    'Bhubaneswar'
];

const popularRoutes = [
    // Andhra Pradesh & Telangana Routes
    { from: 'Hyderabad', to: 'Visakhapatnam', price: '₹1,200' },
    { from: 'Hyderabad', to: 'Vijayawada', price: '₹800' },
    { from: 'Visakhapatnam', to: 'Vijayawada', price: '₹900' },
    { from: 'Hyderabad', to: 'Tirupati', price: '₹1,500' },
    { from: 'Visakhapatnam', to: 'Kakinada', price: '₹600' },
    { from: 'Kakinada', to: 'Visakhapatnam', price: '₹600' },
    { from: 'Vijayawada', to: 'Tirupati', price: '₹1,000' },
    { from: 'Tirupati', to: 'Vijayawada', price: '₹1,000' },
    { from: 'Visakhapatnam', to: 'Rajahmundry', price: '₹700' },
    { from: 'Rajahmundry', to: 'Visakhapatnam', price: '₹700' },
    { from: 'Kakinada', to: 'Rajahmundry', price: '₹400' },
    { from: 'Rajahmundry', to: 'Kakinada', price: '₹400' },
    
    // Inter-state Routes from Hyderabad
    { from: 'Hyderabad', to: 'Delhi', price: '₹3,500' },
    { from: 'Delhi', to: 'Hyderabad', price: '₹3,500' },
    { from: 'Hyderabad', to: 'Bangalore', price: '₹1,800' },
    { from: 'Bangalore', to: 'Hyderabad', price: '₹1,800' },
    { from: 'Hyderabad', to: 'Chennai', price: '₹1,600' },
    { from: 'Chennai', to: 'Hyderabad', price: '₹1,600' },
    { from: 'Hyderabad', to: 'Mumbai', price: '₹2,200' },
    { from: 'Mumbai', to: 'Hyderabad', price: '₹2,200' },
    { from: 'Hyderabad', to: 'Pune', price: '₹2,000' },
    { from: 'Pune', to: 'Hyderabad', price: '₹2,000' },
    
    // Visakhapatnam to other states
    { from: 'Visakhapatnam', to: 'Bhubaneswar', price: '₹1,100' },
    { from: 'Bhubaneswar', to: 'Visakhapatnam', price: '₹1,100' },
    
    // New routes to match all cities
    { from: 'Hyderabad', to: 'Kolkata', price: '₹3,200' },
    { from: 'Kolkata', to: 'Hyderabad', price: '₹3,200' },
    { from: 'Hyderabad', to: 'Ahmedabad', price: '₹2,800' },
    { from: 'Ahmedabad', to: 'Hyderabad', price: '₹2,800' },
    { from: 'Hyderabad', to: 'Jaipur', price: '₹3,000' },
    { from: 'Jaipur', to: 'Hyderabad', price: '₹3,000' },
    { from: 'Visakhapatnam', to: 'Chennai', price: '₹1,300' },
    { from: 'Chennai', to: 'Visakhapatnam', price: '₹1,300' },
    { from: 'Bangalore', to: 'Chennai', price: '₹900' },
    { from: 'Chennai', to: 'Bangalore', price: '₹900' },
    { from: 'Mumbai', to: 'Pune', price: '₹500' },
    { from: 'Pune', to: 'Mumbai', price: '₹500' },
    { from: 'Delhi', to: 'Jaipur', price: '₹800' },
    { from: 'Jaipur', to: 'Delhi', price: '₹800' },
    { from: 'Hyderabad', to: 'Nagpur', price: '₹1,400' },
    { from: 'Nagpur', to: 'Hyderabad', price: '₹1,400' },
    { from: 'Visakhapatnam', to: 'Kolkata', price: '₹1,800' },
    { from: 'Kolkata', to: 'Visakhapatnam', price: '₹1,800' },
    { from: 'Bangalore', to: 'Mysore', price: '₹400' },
    { from: 'Mysore', to: 'Bangalore', price: '₹400' },
    { from: 'Chennai', to: 'Coimbatore', price: '₹1,000' },
    { from: 'Coimbatore', to: 'Chennai', price: '₹1,000' },
    { from: 'Hyderabad', to: 'Warangal', price: '₹300' },
    { from: 'Warangal', to: 'Hyderabad', price: '₹300' }
];

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/search', { state: searchData });
  };

  const handleChange = (e) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value
    });
  };

  const handleCitySelect = (fromCity, toCity) => {
    setSearchData({
      ...searchData,
      from: fromCity,
      to: toCity
    });
  };

  const handleSwapCities = () => {
    setSearchData({
      ...searchData,
      from: searchData.to,
      to: searchData.from
    });
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="hero-overlay"></div>
        </div>

        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-text">
              {isAuthenticated ? (
                <div className="welcome-message">
                  <h1>{t('Welcome back, {{name}}!', { name: user?.name })}</h1>
                  <p>{t('Ready for your next adventure?')}</p>
                  <button onClick={handleLogout} className="logout-btn">
                    {t('Logout')}
                  </button>
                </div>
              ) : (
                <>
                  <div className="hero-icon-title">
                    <div className="hero-bus-icon">🚌</div>
                    <h1>{t('Book a Bus')}</h1>
                  </div>
                  <p>{t('Search and book bus tickets')}</p>
                  <button onClick={() => navigate('/search')} className="hero-book-btn">
                    {t('Book Now')}
                  </button>
                </>
              )}
            </div>

            {/* Search Card */}
            <div className="search-card">
              <div className="search-card-header">
                <div className="search-title">
                  <div className="bus-icon">🚌</div>
                  <h2>{t('Find Your Perfect Bus')}</h2>
                </div>
                <div className="trust-badge">
                  <span className="trust-icon">⭐</span>
                  {t('Trusted by 1M+ Travelers')}
                </div>
              </div>

              <form onSubmit={handleSearch} className="search-form">
                <div className="search-grid">
                  {/* From Input */}
                  <div className="input-group">
                    <label className="input-label">
                      <span className="input-icon">📍</span>
                      {t('From')}
                    </label>
                    <div className="input-wrapper">
                      <input
                        type="text"
                        name="from"
                        value={searchData.from}
                        onChange={handleChange}
                        placeholder={t('Departure city')}
                        className="search-input"
                        required
                        list="from-cities"
                      />
                    </div>
                  </div>

                  {/* Swap Button */}
                  <div className="swap-container">
                    <button
                      type="button"
                      className="swap-btn"
                      onClick={handleSwapCities}
                      aria-label={t('Swap cities')}
                    >
                      <span className="swap-icon">⇄</span>
                    </button>
                  </div>

                  {/* To Input */}
                  <div className="input-group">
                    <label className="input-label">
                      <span className="input-icon">🎯</span>
                      {t('To')}
                    </label>
                    <div className="input-wrapper">
                      <input
                        type="text"
                        name="to"
                        value={searchData.to}
                        onChange={handleChange}
                        placeholder={t('Arrival city')}
                        className="search-input"
                        required
                        list="to-cities"
                      />
                    </div>
                  </div>

                  {/* Date Input */}
                  <div className="input-group">
                    <label className="input-label">
                      <span className="input-icon">📅</span>
                      {t('Journey Date')}
                    </label>
                    <div className="input-wrapper">
                      <input
                        type="date"
                        name="date"
                        value={searchData.date}
                        onChange={handleChange}
                        className="search-input"
                        min={new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>
                  </div>

                  {/* Passengers */}
                  <div className="input-group">
                    <label className="input-label">
                      <span className="input-icon">👥</span>
                      {t('Passengers')}
                    </label>
                    <div className="input-wrapper">
                      <select
                        name="passengers"
                        value={searchData.passengers}
                        onChange={handleChange}
                        className="search-input"
                      >
                        {[1,2,3,4,5,6,7,8].map(num => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? t('Passenger') : t('Passengers')}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <datalist id="from-cities">
                  {popularCities.map(city => (
                    <option key={city} value={city} />
                  ))}
                </datalist>
                
                <datalist id="to-cities">
                  {popularCities.map(city => (
                    <option key={city} value={city} />
                  ))}
                </datalist>

                <button type="submit" className="search-btn">
                  <span className="btn-content">
                    <span className="search-icon">🔍</span>
                    {t('Search Buses')}
                    <span className="btn-arrow">→</span>
                  </span>
                </button>
              </form>

              {/* Quick Routes */}
              <div className="quick-routes">
                <p className="routes-title">{t('Popular Routes:')}</p>
                <div className="routes-list">
                  {popularRoutes.map((route, index) => (
                    <button
                      key={index}
                      className="route-item"
                      onClick={() => handleCitySelect(route.from, route.to)}
                    >
                      <div className="route-info">
                        <span className="route-cities">{route.from} → {route.to}</span>
                        <span className="route-price">{route.price}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2>{t('Why Choose BusBooking?')}</h2>
            <p>{t('Experience seamless bus booking with our premium features')}</p>
          </div>

          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">
                <div className="icon-wrapper">
                  <span>⚡</span>
                </div>
              </div>
              <h3>{t('Instant Confirmation')}</h3>
              <p>{t('Get immediate booking confirmation with e-ticket sent to your email and phone')}</p>
            </div>

            <div className="feature">
              <div className="feature-icon">
                <div className="icon-wrapper">
                  <span>💰</span>
                </div>
              </div>
              <h3>{t('Best Price Guarantee')}</h3>
              <p>{t('Lowest fares with no hidden charges. Save up to 30% on every booking')}</p>
            </div>

            <div className="feature">
              <div className="feature-icon">
                <div className="icon-wrapper">
                  <span>🛡️</span>
                </div>
              </div>
              <h3>{t('Safe & Secure')}</h3>
              <p>{t('Verified operators, sanitized buses, and secure payment processing')}</p>
            </div>

            <div className="feature">
              <div className="feature-icon">
                <div className="icon-wrapper">
                  <span>📱</span>
                </div>
              </div>
              <h3>{t('Live Tracking')}</h3>
              <p>{t('Real-time bus tracking and timely updates for a stress-free journey')}</p>
            </div>

            <div className="feature">
              <div className="feature-icon">
                <div className="icon-wrapper">
                  <span>🎁</span>
                </div>
              </div>
              <h3>{t('Exclusive Offers')}</h3>
              <p>{t('Daily discounts, cashback offers, and special deals for regular travelers')}</p>
            </div>

            <div className="feature">
              <div className="feature-icon">
                <div className="icon-wrapper">
                  <span>💬</span>
                </div>
              </div>
              <h3>{t('24/7 Support')}</h3>
              <p>{t('Round-the-clock customer support to assist you anytime, anywhere')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat">
              <div className="stat-number">5000+</div>
              <div className="stat-label">{t('Bus Routes')}</div>
            </div>
            <div className="stat">
              <div className="stat-number">100+</div>
              <div className="stat-label">{t('Bus Partners')}</div>
            </div>
            <div className="stat">
              <div className="stat-number">1M+</div>
              <div className="stat-label">{t('Happy Customers')}</div>
            </div>
            <div className="stat">
              <div className="stat-number">50+</div>
              <div className="stat-label">{t('Cities Covered')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions Section */}
      <section className="quick-actions-section">
        <div className="container">
          <div className="section-header">
            <h2>{t('Quick Actions')}</h2>
            <p>{t('Everything you need at your fingertips')}</p>
          </div>

          <div className="quick-actions-grid">
            <div className="action-card">
              <div className="action-icon">
                <span>🚌</span>
              </div>
              <h3>{t('Book a Bus')}</h3>
              <p>{t('Search and book bus tickets')}</p>
              <button className="action-btn" onClick={() => navigate('/search')}>
                {t('Book Now')}
              </button>
            </div>

            <div className="action-card">
              <div className="action-icon">
                <span>📋</span>
              </div>
              <h3>{t('My Bookings')}</h3>
              <p>{t('View your past and upcoming trips')}</p>
              <button className="action-btn" onClick={() => navigate('/my-bookings')}>
                {t('View Bookings')}
              </button>
            </div>

            <div className="action-card">
              <div className="action-icon">
                <span>👤</span>
              </div>
              <h3>{t('Profile')}</h3>
              <p>{t('Manage your account details')}</p>
              <button className="action-btn" onClick={() => navigate('/profile')}>
                {t('Edit Profile')}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* App Section */}
      <section className="app-section">
        <div className="container">
          <div className="app-content">
            <div className="app-info">
              <h2>{t('Get the Mobile App')}</h2>
              <p>{t('Book buses on the go with our feature-packed mobile application')}</p>
              <div className="app-features">
                <div className="app-feature">
                  <span className="feature-check">✓</span>
                  {t('Faster bookings')}
                </div>
                <div className="app-feature">
                  <span className="feature-check">✓</span>
                  {t('Exclusive app-only deals')}
                </div>
                <div className="app-feature">
                  <span className="feature-check">✓</span>
                  {t('Live bus tracking')}
                </div>
                <div className="app-feature">
                  <span className="feature-check">✓</span>
                  {t('Easy cancellation')}
                </div>
              </div>
              <div className="download-buttons">
                <button className="download-btn play-store">
                  <span className="store-icon">📱</span>
                  <div className="store-info">
                    <span>{t('GET IT ON')}</span>
                    <span>{t('Google Play')}</span>
                  </div>
                </button>
                <button className="download-btn app-store">
                  <span className="store-icon">📱</span>
                  <div className="store-info">
                    <span>{t('Download on')}</span>
                    <span>{t('App Store')}</span>
                  </div>
                </button>
              </div>
            </div>
            <div className="app-preview">
              <div className="phone-mockup">
                <div className="phone-screen">
                  <div className="app-interface">
                    <div className="app-header">BusBooking</div>
                    <div className="app-body">
                      <div className="search-bar">{t('Search buses...')}</div>
                      <div className="quick-actions">
                        <div className="action-btn">{t('Book Ticket')}</div>
                        <div className="action-btn">{t('My Bookings')}</div>
                      </div>
                      <div className="offers">
                        <div className="offer">50% OFF</div>
                        <div className="offer">{t('Free Cancellation')}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;