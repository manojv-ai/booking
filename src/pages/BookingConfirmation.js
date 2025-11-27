import React, { useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { InvoiceService } from '../services/invoiceService';
import InvoiceTemplate from '../components/InvoiceTemplate';
import '../styles/BookingConfirmation.css';

const BookingConfirmation = ({ bookingData, onClose, onConfirm }) => {
  const { user } = useAuth();
  const invoiceRef = useRef();
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [whatsappSent, setWhatsappSent] = useState(false);

  const completeBookingData = InvoiceService.generateBookingData(bookingData);

  const handleDownloadInvoice = async () => {
    try {
      setIsLoading(true);
      await InvoiceService.downloadPDF(invoiceRef.current);
    } catch (error) {
      alert('Error downloading invoice. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendEmail = async () => {
    try {
      setIsLoading(true);
      const pdfBlob = await InvoiceService.generatePDF(invoiceRef.current);
      await InvoiceService.sendEmailWithInvoice(user.email, completeBookingData, pdfBlob);
      setEmailSent(true);
      alert('Invoice has been sent to your email successfully!');
    } catch (error) {
      alert('Error sending email. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendWhatsApp = async () => {
    try {
      setIsLoading(true);
      await InvoiceService.sendWhatsAppMessage(user.phone, completeBookingData);
      setWhatsappSent(true);
      alert('WhatsApp message opened successfully!');
    } catch (error) {
      alert('Error opening WhatsApp. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmBooking = () => {
    if (onConfirm) {
      onConfirm(completeBookingData);
    }
  };

  return (
    <div className="booking-confirmation-overlay">
      <div className="booking-confirmation-modal">
        <div className="modal-header">
          <h2>🎉 Booking Confirmed!</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="confirmation-details">
          <div className="success-message">
            <div className="success-icon">✅</div>
            <h3>Your booking has been confirmed!</h3>
            <p>Booking ID: <strong>{completeBookingData.bookingId}</strong></p>
          </div>

          <div className="journey-summary">
            <h4>Journey Summary</h4>
            <div className="summary-grid">
              <div className="summary-item">
                <span className="label">Route:</span>
                <span className="value">{completeBookingData.from} → {completeBookingData.to}</span>
              </div>
              <div className="summary-item">
                <span className="label">Bus:</span>
                <span className="value">{completeBookingData.busName}</span>
              </div>
              <div className="summary-item">
                <span className="label">Date & Time:</span>
                <span className="value">{completeBookingData.date} | {completeBookingData.time}</span>
              </div>
              <div className="summary-item">
                <span className="label">Seats:</span>
                <span className="value">{completeBookingData.seats?.join(', ')}</span>
              </div>
              <div className="summary-item">
                <span className="label">Total Amount:</span>
                <span className="value amount">₹{completeBookingData.totalAmount}</span>
              </div>
            </div>
          </div>

          <div className="action-buttons">
            <button 
              className="btn primary"
              onClick={handleDownloadInvoice}
              disabled={isLoading}
            >
              {isLoading ? 'Downloading...' : '📄 Download Invoice'}
            </button>
            
            <button
              className="btn secondary"
              onClick={handleSendEmail}
              disabled={isLoading || emailSent}
            >
              {isLoading ? 'Sending...' : emailSent ? '✅ Email Sent' : '📧 Send to Email'}
            </button>

            <button
              className="btn whatsapp"
              onClick={handleSendWhatsApp}
              disabled={isLoading || whatsappSent}
            >
              {isLoading ? 'Opening...' : whatsappSent ? '✅ WhatsApp Opened' : '💬 Send to WhatsApp'}
            </button>

            <button
              className="btn success"
              onClick={handleConfirmBooking}
            >
              👍 Got It
            </button>
          </div>

          <div className="important-notes">
            <h4>Important Notes:</h4>
            <ul>
              <li>Please carry a valid ID proof during the journey</li>
              <li>Arrive at the boarding point 30 minutes before departure</li>
              <li>Show your e-ticket and ID proof to the bus conductor</li>
              <li>For support, contact: 1800-123-4567</li>
            </ul>
          </div>
        </div>

        {/* Hidden invoice template for PDF generation */}
        <div style={{ display: 'none' }}>
          <InvoiceTemplate 
            ref={invoiceRef} 
            bookingData={completeBookingData} 
            user={user} 
          />
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;