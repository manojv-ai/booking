import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import '../styles/SeatSelection.css';

const SeatSelection = () => {
  const { selectedBus, selectedSeats, selectSeat, setSelectedSeats } = useBooking();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [passengerDetails, setPassengerDetails] = useState([{
    name: '',
    age: '',
    gender: 'male'
  }]);

  if (!selectedBus) {
    navigate('/search');
    return null;
  }

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  // Generate mock seats
  const generateSeats = () => {
    const seats = [];
    const rows = ['A', 'B', 'C', 'D'];
    for (let row of rows) {
      for (let i = 1; i <= 10; i++) {
        const seatId = `${row}${i}`;
        const isBooked = Math.random() > 0.8; // 20% chance of being booked
        seats.push({
          id: seatId,
          number: seatId,
          isBooked,
          type: i === 1 || i === 2 ? 'premium' : 'standard'
        });
      }
    }
    return seats;
  };

  const [seats] = useState(generateSeats());

  const handleSeatClick = (seat) => {
    if (!seat.isBooked) {
      selectSeat(seat);
    }
  };

  const handlePassengerDetailChange = (index, field, value) => {
    const updatedDetails = [...passengerDetails];
    updatedDetails[index] = {
      ...updatedDetails[index],
      [field]: value
    };
    setPassengerDetails(updatedDetails);
  };

  const addPassenger = () => {
    if (passengerDetails.length < selectedSeats.length) {
      setPassengerDetails([...passengerDetails, {
        name: '',
        age: '',
        gender: 'male'
      }]);
    }
  };

  const handleProceedToPayment = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }

    if (passengerDetails.some(detail => !detail.name || !detail.age)) {
      alert('Please fill all passenger details');
      return;
    }

    navigate('/payment');
  };

  const totalAmount = selectedSeats.length * selectedBus.price;

  return (
    <div className="seat-selection-container">
      <h2>Select Your Seats</h2>
      
      <div className="selection-layout">
        <div className="bus-layout">
          <div className="bus-front">Front</div>
          <div className="seats-grid">
            {seats.map(seat => (
              <div
                key={seat.id}
                className={`seat ${seat.isBooked ? 'booked' : ''} ${
                  selectedSeats.find(s => s.id === seat.id) ? 'selected' : ''
                } ${seat.type}`}
                onClick={() => handleSeatClick(seat)}
              >
                {seat.number}
              </div>
            ))}
          </div>
          <div className="legend">
            <div className="legend-item">
              <div className="seat available"></div>
              <span>Available</span>
            </div>
            <div className="legend-item">
              <div className="seat selected"></div>
              <span>Selected</span>
            </div>
            <div className="legend-item">
              <div className="seat booked"></div>
              <span>Booked</span>
            </div>
          </div>
        </div>

        <div className="booking-summary">
          <h3>Booking Summary</h3>
          <div className="bus-details">
            <h4>{selectedBus.busName}</h4>
            <p>{selectedBus.from} → {selectedBus.to}</p>
            <p>Departure: {selectedBus.departure}</p>
            <p>Arrival: {selectedBus.arrival}</p>
          </div>

          <div className="selected-seats">
            <h4>Selected Seats: {selectedSeats.length}</h4>
            {selectedSeats.map(seat => (
              <div key={seat.id} className="seat-item">
                {seat.number} - ${selectedBus.price}
              </div>
            ))}
          </div>

          <div className="passenger-details">
            <h4>Passenger Details</h4>
            {passengerDetails.map((detail, index) => (
              <div key={index} className="passenger-form">
                <input
                  type="text"
                  placeholder="Passenger Name"
                  value={detail.name}
                  onChange={(e) => handlePassengerDetailChange(index, 'name', e.target.value)}
                />
                <input
                  type="number"
                  placeholder="Age"
                  value={detail.age}
                  onChange={(e) => handlePassengerDetailChange(index, 'age', e.target.value)}
                />
                <select
                  value={detail.gender}
                  onChange={(e) => handlePassengerDetailChange(index, 'gender', e.target.value)}
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
            ))}
            {passengerDetails.length < selectedSeats.length && (
              <button onClick={addPassenger} className="add-passenger">
                Add Passenger
              </button>
            )}
          </div>

          <div className="total-amount">
            <h3>Total: ${totalAmount}</h3>
          </div>

          <button 
            onClick={handleProceedToPayment}
            className="proceed-button"
          >
            Proceed to Payment
          </button>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;