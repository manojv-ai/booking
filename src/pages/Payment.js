import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import { InvoiceService } from '../services/invoiceService';
import InvoiceTemplate from '../components/InvoiceTemplate';
import '../styles/Payment.css';

const Payment = () => {
  const { selectedBus, selectedSeats, confirmBooking } = useBooking();
  const { user } = useAuth();
  const navigate = useNavigate();
  const invoiceRef = useRef();

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    name: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [showInvoice, setShowInvoice] = useState(false);
  if (!selectedBus || selectedSeats.length === 0) {
    navigate('/search');
    return null;
  }

  const totalAmount = selectedSeats.length * selectedBus.price;

  const handlePayment = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(async () => {
      const booking = {
        bus: selectedBus,
        seats: selectedSeats,
        passenger: user,
        totalAmount,
        paymentMethod,
        paymentStatus: 'completed'
      };

      const confirmedBooking = confirmBooking(booking);
      setIsProcessing(false);

      // Generate invoice data
      const invoiceData = InvoiceService.generateBookingData(confirmedBooking);
      setShowInvoice(true);

      // Auto-download invoice after a short delay
      setTimeout(async () => {
        try {
          await InvoiceService.downloadPDF(invoiceRef.current);
        } catch (error) {
          console.error('Error downloading invoice:', error);
        }
      }, 1000);

      navigate('/confirmation', { state: { booking: confirmedBooking } });
    }, 2000);
  };

  return (
    <div className="payment-container">
      <h2>Payment</h2>
      
      <div className="payment-layout">
        <div className="payment-summary">
          <h3>Booking Summary</h3>
          <div className="summary-details">
            <div className="bus-info">
              <h4>{selectedBus.busName}</h4>
              <p>{selectedBus.from} → {selectedBus.to}</p>
              <p>Departure: {selectedBus.departure}</p>
              <p>Arrival: {selectedBus.arrival}</p>
            </div>
            
            <div className="seats-info">
              <h4>Selected Seats</h4>
              {selectedSeats.map(seat => (
                <div key={seat.id} className="seat-info">
                  {seat.number} - ₹{selectedBus.price}
                </div>
              ))}
            </div>

            <div className="amount-info">
              <h4>Total Amount: ₹{totalAmount}</h4>
            </div>
          </div>
        </div>

        <div className="payment-form">
          <h3>Payment Method</h3>
          
          <div className="payment-methods">
            <label className="payment-option">
              <input
                type="radio"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Credit/Debit Card
            </label>

            <label className="payment-option">
              <input
                type="radio"
                value="phonepe"
                checked={paymentMethod === 'phonepe'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              PhonePe (QR Code)
            </label>

            <label className="payment-option">
              <input
                type="radio"
                value="gpay"
                checked={paymentMethod === 'gpay'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Google Pay (QR Code)
            </label>

            <label className="payment-option">
              <input
                type="radio"
                value="paytm"
                checked={paymentMethod === 'paytm'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Paytm (QR Code)
            </label>

            <label className="payment-option">
              <input
                type="radio"
                value="cod"
                checked={paymentMethod === 'cod'}
                onChange={(e) => setPaymentMethod(e.target.value)}
              />
              Cash on Delivery
            </label>
          </div>

          {paymentMethod === 'card' && (
            <form onSubmit={handlePayment} className="card-form">
              <div className="form-group">
                <label>Card Number</label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  value={cardDetails.cardNumber}
                  onChange={(e) => setCardDetails({...cardDetails, cardNumber: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={cardDetails.expiry}
                    onChange={(e) => setCardDetails({...cardDetails, expiry: e.target.value})}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>CVV</label>
                  <input
                    type="text"
                    placeholder="123"
                    value={cardDetails.cvv}
                    onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})}
                    required
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>Cardholder Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={cardDetails.name}
                  onChange={(e) => setCardDetails({...cardDetails, name: e.target.value})}
                  required
                />
              </div>

              <button
                type="submit"
                className="pay-button"
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing...' : `Pay ₹${totalAmount}`}
              </button>
            </form>
          )}

          {(paymentMethod === 'phonepe' || paymentMethod === 'gpay' || paymentMethod === 'paytm') && (
            <div className="qr-payment-section">
              <div className="qr-code-placeholder">
                <div className="qr-code">
                  {/* QR Code would be generated here in real implementation */}
                  <div className="qr-pattern">
                    <div className="qr-corner top-left"></div>
                    <div className="qr-corner top-right"></div>
                    <div className="qr-corner bottom-left"></div>
                    <div className="qr-grid"></div>
                  </div>
                </div>
                <p>Scan QR code with {paymentMethod === 'phonepe' ? 'PhonePe' : paymentMethod === 'gpay' ? 'Google Pay' : 'Paytm'} app</p>
                <p className="amount-display">Amount: ₹{totalAmount}</p>
              </div>
              <button
                onClick={handlePayment}
                className="pay-button qr-pay-button"
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing Payment...' : `Confirm Payment - ₹${totalAmount}`}
              </button>
            </div>
          )}

          {paymentMethod === 'cod' && (
            <button
              onClick={handlePayment}
              className="pay-button"
              disabled={isProcessing}
            >
              {isProcessing ? 'Processing...' : `Confirm Booking - ₹${totalAmount}`}
            </button>
          )}

          <div className="security-note">
            <p>🔒 Your payment is secure and encrypted</p>
          </div>
        </div>
      </div>

      {/* Hidden invoice template for PDF generation */}
      {showInvoice && (
        <div style={{ display: 'none' }}>
          <InvoiceTemplate
            ref={invoiceRef}
            bookingData={InvoiceService.generateBookingData({
              bus: selectedBus,
              seats: selectedSeats,
              passenger: user,
              totalAmount,
              paymentMethod,
              paymentStatus: 'completed'
            })}
            user={user}
          />
        </div>
      )}
    </div>
  );
};

export default Payment;