import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTranslation } from 'react-i18next';
import LanguageSelector from '../components/LanguageSelector';
import '../styles/Login.css';

const Login = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login, user, logout } = useAuth();
  const navigate = useNavigate();

  // Password strength calculation
  const getPasswordStrength = (pwd) => {
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[a-z]/.test(pwd)) strength++;
    if (/[A-Z]/.test(pwd)) strength++;
    if (/\d/.test(pwd)) strength++;
    if (/[^a-zA-Z\d]/.test(pwd)) strength++;
    return strength;
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const strengthLabel = passwordStrength <= 2 ? 'Weak' : passwordStrength <= 3 ? 'Medium' : 'Strong';
  const strengthColor = passwordStrength <= 2 ? 'red' : passwordStrength <= 3 ? 'orange' : 'green';

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = t('Email is required');
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = t('Email is invalid');
    }

    if (!formData.password) {
      newErrors.password = t('Password is required');
    } else {
      // Strong password validation
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
      if (!passwordRegex.test(formData.password)) {
        newErrors.password = t('Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one number, and one special character (@$!%*?&)');
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      setIsLoading(true);

      // Simulate API call - in real app, this would be an actual API call
      setTimeout(() => {
        setIsLoading(false);
        // Mock user data - in real app, this would come from API response
        const userData = {
          id: '1',
          email: formData.email,
          name: formData.email.split('@')[0] // Simple mock name
        };
        login(userData);
        navigate('/');
      }, 1500);
    }
  };

  const handleSocialLogin = (provider) => {
    // Mock social login - in real app, this would integrate with OAuth
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      const userData = {
        id: 'social_' + provider,
        email: `user@${provider}.com`,
        name: `User from ${provider}`,
        provider: provider
      };
      login(userData);
      navigate('/');
    }, 1000);
  };

  const handleForgotPassword = () => {
    // Navigate to forgot password page
    navigate('/forgot-password');
  };

  const handleLogout = () => {
    if (window.confirm(t('Are you sure you want to logout?'))) {
      logout();
      navigate('/login');
    }
  };

  // If user is already logged in, show logout option
  if (user) {
    return (
      <div className="login-page">
        <div className="login-container">
          <div className="login-card">
            <div className="login-header">
              <div className="logo-section">
                <div className="bus-icon">🚌</div>
                <h1>BusBooking</h1>
              </div>
              <p className="tagline">Your Journey Begins Here</p>
            </div>

            <div className="already-logged-in">
            <div className="user-welcome">
                <div className="success-icon">✓</div>
                <h3>{t('Welcome back,')} {user.name}!</h3>
                <p>{t('You are already logged in.')}</p>
              </div>

              <div className="logout-actions">
                <button
                  className="continue-btn"
                  onClick={() => navigate('/')}
                >
                  <span className="btn-icon">🏠</span>
                  {t('Continue to Dashboard')}
                </button>

                <button
                  className="logout-btn-full"
                  onClick={handleLogout}
                >
                  <span className="btn-icon">🚪</span>
                  {t('Logout')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          {/* Header Section */}
          <div className="login-header">
            <div className="logo-section">
              <div className="bus-icon">🚌</div>
              <h1>{t('BusBooking')}</h1>
            </div>
            <p className="tagline">{t('Your Journey Begins Here')}</p>
            <LanguageSelector />
          </div>

          {/* Social Login */}
          <div className="social-login">
            <div className="divider">
              <span>Continue with</span>
            </div>
            <div className="social-buttons">
              <button
                type="button"
                className="social-btn google"
                onClick={() => handleSocialLogin('google')}
                disabled={isLoading}
              >
                <svg className="social-icon" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </button>
              <button
                type="button"
                className="social-btn facebook"
                onClick={() => handleSocialLogin('facebook')}
                disabled={isLoading}
              >
                <svg className="social-icon" viewBox="0 0 24 24">
                  <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="divider">
            <span>or continue with email</span>
          </div>

          {/* Form Section */}
          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">
                <span className="label-icon">📧</span>
                {t('Email Address')}
              </label>
              <div className="input-wrapper">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                  placeholder={t('Enter your email')}
                  disabled={isLoading}
                />
                {formData.email && !errors.email && (
                  <span className="input-icon success">✓</span>
                )}
              </div>
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="password">
                <span className="label-icon">🔒</span>
                {t('Password')}
              </label>
              <div className="input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={errors.password ? 'error' : ''}
                  placeholder={t('Enter your password')}
                  disabled={isLoading}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                  aria-label={showPassword ? t('Hide password') : t('Show password')}
                >
                  <span className={showPassword ? 'eye-slash' : 'eye'}>👁️</span>
                </button>
              </div>
              {formData.password && (
                <div className="password-strength">
                  <div className="strength-bar">
                    <div
                      className="strength-fill"
                      style={{
                        width: `${(passwordStrength / 5) * 100}%`,
                        backgroundColor: strengthColor
                      }}
                    ></div>
                  </div>
                  <span className="strength-text" style={{ color: strengthColor }}>
                    {strengthLabel}
                  </span>
                </div>
              )}
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>

            <div className="form-options">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  disabled={isLoading}
                />
                <span className="checkmark"></span>
                {t('Remember me')}
              </label>
              <button
                type="button"
                className="forgot-password"
                onClick={handleForgotPassword}
                disabled={isLoading}
              >
                {t('Forgot Password?')}
              </button>
            </div>

            <button
              type="submit"
              className={`login-btn ${isLoading ? 'loading' : ''}`}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <div className="spinner"></div>
                  {t('Signing in...')}
                </>
              ) : (
                <>
                  <span className="btn-icon">🚀</span>
                  {t('Sign In')}
                </>
              )}
            </button>
          </form>

          {/* Footer Section */}
          <div className="login-footer">
            <p>
              {t("Don't have an account?")}{' '}
              <Link to="/register" className="create-account-btn">
                {t('Create one now')}
              </Link>
            </p>
          </div>
        </div>

          {/* Additional Info */}
          <div className="login-info">
            <div className="info-card">
              <h3>{t('Why choose BusBooking?')}</h3>
              <ul>
                <li>✓ {t('Book tickets in seconds')}</li>
                <li>✓ {t('5000+ routes available')}</li>
                <li>✓ {t('Secure payments')}</li>
                <li>✓ {t('24/7 customer support')}</li>
              </ul>
            </div>
          </div>
      </div>
    </div>
  );
};

export default Login;
