import React, { createContext, useState, useContext } from 'react';

const BookingContext = createContext();

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};

export const BookingProvider = ({ children }) => {
  const [selectedBus, setSelectedBus] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookingDetails, setBookingDetails] = useState(null);
  const [bookings, setBookings] = useState([]);

  const selectBus = (bus) => {
    setSelectedBus(bus);
  };

  const selectSeat = (seat) => {
    setSelectedSeats(prev => {
      const isSelected = prev.find(s => s.id === seat.id);
      if (isSelected) {
        return prev.filter(s => s.id !== seat.id);
      } else {
        return [...prev, seat];
      }
    });
  };

  const confirmBooking = (booking) => {
    const newBooking = {
      ...booking,
      id: Date.now().toString(),
      status: 'confirmed',
      bookingDate: new Date().toISOString()
    };
    setBookings(prev => [...prev, newBooking]);
    setBookingDetails(newBooking);
    setSelectedBus(null);
    setSelectedSeats([]);
    return newBooking;  
  };

  const cancelBooking = (bookingId) => {
    setBookings(prev => 
      prev.map(booking => 
        booking.id === bookingId 
          ? { ...booking, status: 'cancelled' }
          : booking
      )
    );
  };

  const value = {
    selectedBus,
    selectedSeats,
    bookingDetails,
    bookings,
    selectBus,
    selectSeat,
    confirmBooking,
    cancelBooking,
    setSelectedSeats
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};