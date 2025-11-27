import React from 'react';

const InvoiceTemplate = React.forwardRef(({ bookingData, user }, ref) => {
  const invoiceNumber = `AB${Date.now()}`;
  const issueDate = new Date().toLocaleDateString();
  
  return (
    <div ref={ref} className="invoice-template">
      <div className="invoice-header">
        <div className="company-info">
          <div className="logo">🚌</div>
          <h1>AbhiBus</h1>
          <p>India's Leading Bus Booking Platform</p>
        </div>
        <div className="invoice-info">
          <h2>INVOICE</h2>
          <p><strong>Invoice No:</strong> {invoiceNumber}</p>
          <p><strong>Date:</strong> {issueDate}</p>
        </div>
      </div>

      <div className="invoice-body">
        <div className="section">
          <h3>Passenger Details</h3>
          <div className="details-grid">
            <div>
              <strong>Name:</strong> {user?.name}
            </div>
            <div>
              <strong>Email:</strong> {user?.email}
            </div>
            <div>
              <strong>Phone:</strong> {user?.phone || 'Not provided'}
            </div>
          </div>
        </div>

        <div className="section">
          <h3>Journey Details</h3>
          <div className="journey-info">
            <div className="route">
              <span className="from">{bookingData.from}</span>
              <span className="arrow">→</span>
              <span className="to">{bookingData.to}</span>
            </div>
            <div className="journey-details">
              <p><strong>Bus:</strong> {bookingData.busName}</p>
              <p><strong>Date:</strong> {bookingData.date}</p>
              <p><strong>Time:</strong> {bookingData.time}</p>
              <p><strong>Seats:</strong> {bookingData.seats?.join(', ')}</p>
              <p><strong>Booking ID:</strong> {bookingData.bookingId}</p>
            </div>
          </div>
        </div>

        <div className="section">
          <h3>Fare Details</h3>
          <table className="fare-table">     
            <thead>
              <tr>
                <th>Description</th>
                <th>Quantity</th>
                <th>Amount</th>
              </tr>   
            </thead>
            <tbody>
              <tr>
                <td>Bus Ticket ({bookingData.seats?.length} seats)</td>
                <td>{bookingData.seats?.length}</td>
                <td>₹{bookingData.baseFare}</td>
              </tr>
              <tr>
                <td>Taxes & Charges</td>
                <td>-</td>
                <td>₹{bookingData.tax}</td>
              </tr>
              <tr>
                <td>Service Fee</td>
                <td>-</td>
                <td>₹{bookingData.serviceFee}</td>
              </tr>
              <tr className="total">
                <td colSpan="2"><strong>Total Amount</strong></td>
                <td><strong>₹{bookingData.totalAmount}</strong></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="section">
          <h3>Payment Information</h3>
          <div className="payment-info">
            <p><strong>Payment Status:</strong> <span className="status paid">Paid</span></p>
            <p><strong>Payment Method:</strong> {bookingData.paymentMethod}</p>
            <p><strong>Transaction ID:</strong> {bookingData.transactionId}</p>
          </div>
        </div>

        <div className="terms">
          <h3>Terms & Conditions</h3>
          <ul>
            <li>Please carry a valid ID proof during the journey</li>
            <li>Boarding point: {bookingData.boardingPoint}</li>
            <li>Reporting time: 30 minutes before departure</li>
            <li>Cancellation charges apply as per policy</li>
            <li>For support: support@abhibus.com | 1800-123-4567</li>
          </ul>
        </div>
      </div>

      <div className="invoice-footer">
        <p>Thank you for choosing AbhiBus! Have a safe journey! 🚌</p>
        <p className="footer-note">This is a computer-generated invoice. No signature required.</p>
      </div>
    </div>
  );
});

export default InvoiceTemplate;