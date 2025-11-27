// BusTicket.jsx
import React, { useState } from 'react';
import './BusTicket.css';

const BusTicket = () => {
  const [ticketData, setTicketData] = useState({
    passengerName: 'John Doe',
    bookingId: 'BUS' + Math.random().toString(36).substr(2, 8).toUpperCase(),
    busName: 'Express Travels',
    busType: 'AC Sleeper',
    from: 'hyderabad',
    to: 'vishakapatanam',
    departureDate: '2024-01-15',
    departureTime: '22:30',
    arrivalTime: '06:00',
    seatNumber: 'A12',
    totalAmount: '$45.00',
    bookingDate: new Date().toLocaleDateString(),
    email: 'john.doe@example.com',
    phone: '+91 6303167905'
  });

  const handlePrint = () => {
    window.print();
  };

  const handleEmail = () => {
    const ticketContent = document.getElementById('ticket-content').innerHTML;
    const mailtoLink = `mailto:${ticketData.email}?subject=Bus Booking Confirmation - ${ticketData.bookingId}&body=Your bus ticket is attached below. Please show this ticket during boarding.%0D%0A%0D%0ABooking ID: ${ticketData.bookingId}%0D%0APassenger: ${ticketData.passengerName}%0D%0ARoute: ${ticketData.from} to ${ticketData.to}%0D%0ADate: ${ticketData.departureDate}%0D%0ATime: ${ticketData.departureTime}`;
    
    window.location.href = mailtoLink;
  };

  return (
    <div className="bus-ticket-container">
      <div className="ticket-actions">
        <button onClick={handlePrint} className="action-btn print-btn">
          Print Ticket
        </button>
        <button onClick={handleEmail} className="action-btn email-btn">
          Send to Email
        </button>
      </div>

      <div id="ticket-content" className="ticket-wrapper">
        <div className="bus-ticket">
          {/* Ticket Header */}
          <div className="ticket-header">
            <div className="company-logo">
              <h2>ExpressBus</h2>
              <span>Safe & Comfortable Travel</span>
            </div>
            <div className="booking-status">
              <span className="status-confirmed">CONFIRMED</span>
              <div className="booking-id">Booking ID: {ticketData.bookingId}</div>
            </div>
          </div>

          {/* Passenger Details */}
          <div className="ticket-section">
            <h3>Passenger Details</h3>
            <div className="details-grid">
              <div className="detail-item">
                <label>Passenger Name</label>
                <strong>{ticketData.passengerName}</strong>
              </div>
              <div className="detail-item">
                <label>Email</label>
                <span>{ticketData.email}</span>
              </div>
              <div className="detail-item">
                <label>Phone</label>
                <span>{ticketData.phone}</span>
              </div>
              <div className="detail-item">
                <label>Booking Date</label>
                <span>{ticketData.bookingDate}</span>
              </div>
            </div>
          </div>

          {/* Journey Details */}
          <div className="ticket-section">
            <h3>Journey Details</h3>
            <div className="journey-info">
              <div className="route">
                <div className="location">
                  <span className="city">{ticketData.from}</span>
                  <span className="time">{ticketData.departureTime}</span>
                </div>
                <div className="route-line">
                  <div className="line"></div>
                  <div className="duration">7h 30m</div>
                </div>
                <div className="location">
                  <span className="city">{ticketData.to}</span>
                  <span className="time">{ticketData.arrivalTime}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bus and Seat Details */}
          <div className="ticket-section">
            <div className="details-grid">
              <div className="detail-item">
                <label>Bus Name</label>
                <span>{ticketData.busName}</span>
              </div>
              <div className="detail-item">
                <label>Bus Type</label>
                <span>{ticketData.busType}</span>
              </div>
              <div className="detail-item">
                <label>Seat Number</label>
                <span className="seat-number">{ticketData.seatNumber}</span>
              </div>
              <div className="detail-item">
                <label>Travel Date</label>
                <span>{ticketData.departureDate}</span>
              </div>
            </div>
          </div>

          {/* Fare Details */}
          <div className="ticket-section fare-details">
            <h3>Fare Details</h3>
            <div className="fare-breakup">
              <div className="fare-item">
                <span>Ticket Fare</span>
                <span>$40.00</span>
              </div>
              <div className="fare-item">
                <span>Tax & Charges</span>
                <span>$5.00</span>
              </div>
              <div className="fare-item total">
                <strong>Total Amount</strong>
                <strong>{ticketData.totalAmount}</strong>
              </div>
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="ticket-footer">
            <div className="terms">
              <h4>Important Information:</h4>
              <ul>
                <li>Please arrive at the boarding point 30 minutes before departure</li>
                <li>Carry a valid photo ID proof</li>
                <li>Ticket is non-transferable</li>
                <li>For cancellation, please contact customer support</li>
              </ul>
            </div>
            <div className="barcode">
              <div className="barcode-placeholder">
                {/* Simple barcode representation */}
                <div className="barcode-lines">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div 
                      key={i} 
                      className="barcode-line"
                      style={{ height: `${20 + Math.random() * 30}px` }}
                    ></div>
                  ))}
                </div>
                <div className="barcode-number">{ticketData.bookingId}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusTicket;