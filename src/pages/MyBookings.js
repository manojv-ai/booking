import React from 'react';
import { useBooking } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import '../styles/MyBookings.css';

const MyBookings = () => {
  const { bookings, cancelBooking } = useBooking();
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="my-bookings-container">
        <div className="login-prompt">
          <h2>Please login to view your bookings</h2>
        </div>
      </div>
    );
  }

  const handleCancel = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      cancelBooking(bookingId);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="my-bookings-container">
      <h2>My Bookings</h2>
      
      {bookings.length === 0 ? (
        <div className="no-bookings">
          <h3>No bookings found</h3>
          <p>You haven't made any bookings yet.</p>
        </div>
      ) : (
        <div className="bookings-list">
          {bookings.map(booking => (
            <div key={booking.id} className="booking-card">
              <div className="booking-header">
                <div className="booking-id">Booking ID: {booking.id}</div>
                <div className={`booking-status ₹{booking.status}`}>
                  {booking.status.toUpperCase()}
                </div>
              </div>
              
              <div className="booking-details">
                <div className="route-info">
                  <h3>{booking.bus.from} → {booking.bus.to}</h3>
                  <p>{booking.bus.busName} • {booking.bus.type}</p>
                </div>
                
                <div className="timing-info">
                  <div className="time">
                    <strong>Departure:</strong> {booking.bus.departure}
                  </div>
                  <div className="time">
                    <strong>Arrival:</strong> {booking.bus.arrival}
                  </div>
                  <div className="date">
                    Booked on: {formatDate(booking.bookingDate)}
                  </div>
                </div>
                
                <div className="seat-info">
                  <strong>Seats:</strong>
                  <div className="seats">
                    {booking.seats.map(seat => (
                      <span key={seat.id} className="seat-tag">
                        {seat.number}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="amount-info">
                  <strong>Total Paid:</strong> ₹{booking.totalAmount}
                </div>
              </div>
              
              <div className="booking-actions">
                {booking.status === 'confirmed' && (
                  <button 
                    onClick={() => handleCancel(booking.id)}
                    className="cancel-button"
                  >
                    Cancel Booking
                  </button>
                )}
                <button className="details-button">
                  View Details
                </button>
                <button className="download-button">
                  Download Ticket
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;