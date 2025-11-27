import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Add this import
import './ForgotPassword.css';

const ForgotPassword = () => {
  const navigate = useNavigate(); // Add this hook
  
  const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: New Password, 4: Success
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [generatedOTP, setGeneratedOTP] = useState('');
  const [showOTPModal, setShowOTPModal] = useState(false);

  const otpInputs = useRef([]);

  // Generate random 6-digit OTP
  const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };

  // Simulate sending OTP (frontend only)
  const simulateSendOTP = (email) => {
    const otp = generateOTP();
    setGeneratedOTP(otp);
    
    // Store in localStorage for persistence during development
    localStorage.setItem('demo_otp', otp);
    localStorage.setItem('demo_otp_email', email);
    
    return { success: true, otp };
  };

  // Handle Back to Login - Updated to use navigate
  const handleBackToLogin = () => {
    // Clear any stored data
    localStorage.removeItem('demo_otp');
    localStorage.removeItem('demo_otp_email');
    
    // Navigate back to login page
    navigate('/login');
  };

  // Handle email submission
  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!email) {
      setError('Email address is required');
      return;
    }
    
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setLoading(true);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const result = simulateSendOTP(email);
      if (result.success) {
        setStep(2);
        setResendTimer(30);
        setShowOTPModal(true); // Show OTP in modal for testing
      }
    } catch (err) {
      setError('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP verification
  const handleOTPSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const enteredOTP = otp.join('');
    
    if (enteredOTP.length !== 6) {
      setError('Please enter complete 6-digit OTP');
      return;
    }

    // Verify OTP against generated OTP
    const storedOTP = localStorage.getItem('demo_otp');
    if (enteredOTP !== storedOTP && enteredOTP !== generatedOTP) {
      setError('Invalid OTP. Please try again.');
      return;
    }

    setStep(3); // Move to password reset step
    setShowOTPModal(false);
  };

  // Handle password reset
  const handlePasswordReset = async (e) => {
    e.preventDefault();
    setError('');

    if (!newPassword || !confirmPassword) {
      setError('Please fill all fields');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      // Simulate API call to reset password
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Clear stored OTP data
      localStorage.removeItem('demo_otp');
      localStorage.removeItem('demo_otp_email');
      
      setStep(4); // Success step
    } catch (err) {
      setError('Failed to reset password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Handle OTP input change
  const handleOtpChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      otpInputs.current[index + 1].focus();
    }
  };

  // Handle OTP key down for backspace
  const handleOtpKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputs.current[index - 1].focus();
    }
  };

  // Resend OTP functionality
  const handleResendOTP = async () => {
    if (resendTimer > 0) return;
    
    setLoading(true);
    setError('');

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const result = simulateSendOTP(email);
      if (result.success) {
        setResendTimer(30);
        setError('');
        setOtp(['', '', '', '', '', '']);
        setShowOTPModal(true);
        otpInputs.current[0].focus();
      }
    } catch (err) {
      setError('Failed to resend OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Countdown timer for resend OTP
  useEffect(() => {
    let timer;
    if (resendTimer > 0) {
      timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [resendTimer]);

  // Check for existing OTP on component mount
  useEffect(() => {
    const storedOTP = localStorage.getItem('demo_otp');
    const storedEmail = localStorage.getItem('demo_otp_email');
    
    if (storedOTP && storedEmail) {
      setGeneratedOTP(storedOTP);
      setEmail(storedEmail);
      setStep(2);
    }
  }, []);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Render different steps
  const renderStep1 = () => (
    <div className="forgot-password-card">
      <h2>Forgot Password</h2>
      <p>Enter your email address and we'll send you an OTP to reset your password.</p>
      
      <form onSubmit={handleEmailSubmit} className="forgot-password-form">
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className={error ? 'error' : ''}
            disabled={loading}
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? (
            <>
              <div className="spinner"></div>
              Sending OTP...
            </>
          ) : (
            'Send OTP'
          )}
        </button>
      </form>

      <button 
        onClick={handleBackToLogin} // Use the new function
        className="back-to-login-link"
        disabled={loading}
      >
        ← Back to Login
      </button>
    </div>
  );

  const renderStep2 = () => (
    <div className="forgot-password-card">
      <h2>Verify OTP</h2>
      <p>We've sent a 6-digit OTP to <strong>{email}</strong></p>
      <p className="demo-note">(Check the popup for OTP - this is for demo)</p>
      
      <form onSubmit={handleOTPSubmit} className="otp-form">
        <div className="otp-container">
          {otp.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (otpInputs.current[index] = el)}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleOtpChange(index, e.target.value)}
              onKeyDown={(e) => handleOtpKeyDown(index, e)}
              className="otp-input"
              disabled={loading}
            />
          ))}
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="resend-otp">
          {resendTimer > 0 ? (
            <span>Resend OTP in {resendTimer}s</span>
          ) : (
            <button 
              type="button" 
              onClick={handleResendOTP}
              className="resend-btn"
              disabled={loading}
            >
              Resend OTP
            </button>
          )}
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? (
            <>
              <div className="spinner"></div>
              Verifying...
            </>
          ) : (
            'Verify OTP'
          )}
        </button>
      </form>

      <div className="action-buttons">
        <button 
          onClick={() => setStep(1)}
          className="back-button"
          disabled={loading}
        >
          ← Change Email
        </button>
        <button 
          onClick={handleBackToLogin} // Use the new function
          className="back-to-login-link"
          disabled={loading}
        >
          Back to Login
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="forgot-password-card">
      <h2>Reset Password</h2>
      <p>Create your new password</p>
      
      <form onSubmit={handlePasswordReset} className="password-form">
        <div className="form-group">
          <label htmlFor="newPassword">New Password</label>
          <input
            type="password"
            id="newPassword"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new password (min 6 characters)"
            className={error ? 'error' : ''}
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            className={error ? 'error' : ''}
            disabled={loading}
          />
        </div>

        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? (
            <>
              <div className="spinner"></div>
              Resetting...
            </>
          ) : (
            'Reset Password'
          )}
        </button>
      </form>

      <div className="action-buttons">
        <button 
          onClick={() => setStep(2)}
          className="back-button"
          disabled={loading}
        >
          ← Back to OTP
        </button>
        <button 
          onClick={handleBackToLogin} // Use the new function
          className="back-to-login-link"
          disabled={loading}
        >
          Back to Login
        </button>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="forgot-password-card">
      <div className="success-message">
        <div className="success-icon">✓</div>
        <h2>Password Reset Successful!</h2>
        <p>Your password has been reset successfully.</p>
        <p>You can now login with your new password.</p>
        <button 
          onClick={handleBackToLogin} // Use the new function
          className="back-to-login-btn"
        >
          Back to Login
        </button>
      </div>
    </div>
  );

  return (
    <div className="forgot-password-container">
      {step === 1 && renderStep1()}
      {step === 2 && renderStep2()}
      {step === 3 && renderStep3()}
      {step === 4 && renderStep4()}

      {/* OTP Modal for Demo */}
      {showOTPModal && (
        <div className="otp-modal-overlay">
          <div className="otp-modal">
            <h3>Demo OTP</h3>
            <p>Since this is a frontend demo, here's your OTP:</p>
            <div className="demo-otp-display">
              <strong>{generatedOTP}</strong>
            </div>
            <p className="demo-note">In a real app, this would be sent to your email</p>
            <button 
              onClick={() => setShowOTPModal(false)}
              className="close-modal-btn"
            >
              Got it, close this
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ForgotPassword;