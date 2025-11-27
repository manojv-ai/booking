import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/Header.css';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/login');
    }
  };

  const handleHomeClick = () => {
    navigate('/');
  };

  const handleProfileClick = () => {
    // Navigate to profile page or show profile modal
    alert('Profile page would open here');
    setShowDropdown(false);
  };

  return (
    <header className="app-header">
      <div className="header-content">
        {/* Logo Section */}
        <div className="logo-section" onClick={handleHomeClick}>
          <div className="bus-icon">🚌</div>
          <h1 className="logo-text">AbhiBus</h1>
        </div>

        {/* User Section */}
        {user && (
          <div className="user-section">
            <span className="welcome-text">
              Welcome, <strong>{user.name}</strong>
            </span>
            
            <div className="user-dropdown">
              <button 
                className="user-menu-btn"
                onClick={() => setShowDropdown(!showDropdown)}
              >
                <div className="user-avatar">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <i className={`dropdown-arrow ${showDropdown ? 'open' : ''}`}></i>
              </button>

              {showDropdown && (
                <div className="dropdown-menu">
                  <div className="dropdown-header">
                    <div className="user-avatar large">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="user-info">
                      <div className="user-name">{user.name}</div>
                      <div className="user-email">{user.email}</div>
                    </div>
                  </div>
                  
                  <div className="dropdown-divider"></div>
                  
                  <button 
                    className="dropdown-item"
                    onClick={handleProfileClick}
                  >
                    <i className="fas fa-user"></i>
                    <span>My Profile</span>
                  </button>
                  
                  <button className="dropdown-item">
                    <i className="fas fa-cog"></i>
                    <span>Settings</span>
                  </button>
                  
                  <button className="dropdown-item">
                    <i className="fas fa-question-circle"></i>
                    <span>Help & Support</span>
                  </button>
                  
                  <div className="dropdown-divider"></div>
                  
                  <button 
                    className="dropdown-item logout"
                    onClick={handleLogout}
                  >
                    <i className="fas fa-sign-out-alt"></i>
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>

            {/* Simple Logout Button (alternative) */}
            <button 
              className="logout-btn"
              onClick={handleLogout}
              title="Logout"
            >
              <i className="fas fa-sign-out-alt"></i>
              <span>Logout</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;