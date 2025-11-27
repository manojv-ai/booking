import React from 'react';
import '../styles/LogoutButton.css';

const LogoutButton = ({ onLogout, userName = 'User' }) => {
  const handleLogout = () => {
    // Clear user data from localStorage/sessionStorage
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    sessionStorage.removeItem('userToken');

    // Clear any app state
    if (onLogout) {
      onLogout();
    } else {
      // Default behavior - redirect to login
      window.location.href = '/login';
    }
  };

  const handleConfirmLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      handleLogout();
    }
  };

  return (
    <div className="logout-container">
      <div className="user-info">
        <span className="user-greeting">Hello, {userName}</span>
      </div>
      <button
        className="logout-btn"
        onClick={handleConfirmLogout}
        title="Logout"
      >
        <i className="fas fa-sign-out-alt"></i>
        <span>Logout</span>
      </button>
    </div>
  );
};

export default LogoutButton;
