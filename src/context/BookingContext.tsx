import React, { createContext, useContext, useState, useCallback } from 'react';

const BookingContext = createContext(null);

const generateBookingId = () => {
  const prefix = 'RW';
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
};

export const BookingProvider = ({ children }) => {
  const [bookingState, setBookingState] = useState({
    status: 'idle', // idle | selecting | reviewing | confirmed
    type: null,     // 'hotel' | 'trip'
    data: null
  });

  const [bookingHistory, setBookingHistory] = useState(() => {
    try {
      const stored = localStorage.getItem('ranaWayBookings');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const startHotelBooking = useCallback((hotel) => {
    setBookingState({
      status: 'selecting',
      type: 'hotel',
      data: {
        hotel,
        selectedRoom: null,
        checkIn: '',
        checkOut: '',
        checkInTime: '14:00',
        checkOutTime: '12:00',
        adults: 2,
        kids: 0,
        rooms: 1,
        totalPrice: 0,
        nights: 0
      }
    });
  }, []);

  const startTripBooking = useCallback((trip) => {
    setBookingState({
      status: 'selecting',
      type: 'trip',
      data: {
        trip,
        tripType: 'standard',
        tripDate: '',
        departureTime: '08:00',
        adults: 2,
        kids: 0,
        transportation: 'private',
        accommodation: trip.includedHotel || 'own',
        selectedHotel: trip.includedHotel || null,
        totalPrice: 0
      }
    });
  }, []);

  const updateBooking = useCallback((updates) => {
    setBookingState(prev => ({
      ...prev,
      status: 'reviewing',
      data: { ...prev.data, ...updates }
    }));
  }, []);

  const confirmBooking = useCallback(() => {
    if (bookingState.status !== 'reviewing' && bookingState.status !== 'selecting') return;

    const bookingId = generateBookingId();
    const confirmedBooking = {
      id: bookingId,
      type: bookingState.type,
      data: bookingState.data,
      confirmedAt: new Date().toISOString(),
      status: 'confirmed'
    };

    const newHistory = [confirmedBooking, ...bookingHistory];
    setBookingHistory(newHistory);

    try {
      localStorage.setItem('ranaWayBookings', JSON.stringify(newHistory));
    } catch (e) {
      console.warn('Could not save to localStorage:', e);
    }

    setBookingState({
      status: 'confirmed',
      type: bookingState.type,
      data: { ...bookingState.data, bookingId, confirmedAt: confirmedBooking.confirmedAt }
    });

    return bookingId;
  }, [bookingState, bookingHistory]);

  const cancelBooking = useCallback(() => {
    setBookingState({ status: 'idle', type: null, data: null });
  }, []);

  const clearBooking = useCallback(() => {
    setBookingState({ status: 'idle', type: null, data: null });
  }, []);

  const goToReview = useCallback(() => {
    setBookingState(prev => ({ ...prev, status: 'reviewing' }));
  }, []);

  const goBackToSelecting = useCallback(() => {
    setBookingState(prev => ({ ...prev, status: 'selecting' }));
  }, []);

  return (
    <BookingContext.Provider value={{
      bookingState,
      bookingHistory,
      startHotelBooking,
      startTripBooking,
      updateBooking,
      confirmBooking,
      cancelBooking,
      clearBooking,
      goToReview,
      goBackToSelecting,
      generateBookingId
    }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) throw new Error('useBooking must be used within BookingProvider');
  return context;
};

export default BookingContext;
