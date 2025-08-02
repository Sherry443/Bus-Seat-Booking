import React, { createContext, useContext, useReducer } from 'react';

const BookingContext = createContext();

const initialState = {
  searchData: null,
  selectedBus: null,
  bookingData: null,
  finalBooking: null,
  currentStep: 'search'
};

const bookingReducer = (state, action) => {
  switch (action.type) {
    case 'SET_SEARCH_DATA':
      return {
        ...state,
        searchData: action.payload,
        currentStep: 'results'
      };
    case 'SELECT_BUS':
      return {
        ...state,
        selectedBus: action.payload,
        currentStep: 'seats'
      };
    case 'SET_BOOKING_DATA':
      return {
        ...state,
        bookingData: action.payload,
        currentStep: 'checkout'
      };
    case 'CONFIRM_BOOKING':
      return {
        ...state,
        finalBooking: action.payload,
        currentStep: 'success'
      };
    case 'RESET_BOOKING':
      return initialState;
    case 'GO_BACK':
      return {
        ...state,
        currentStep: action.payload
      };
    default:
      return state;
  }
};

export const BookingProvider = ({ children }) => {
  const [state, dispatch] = useReducer(bookingReducer, initialState);

  const setSearchData = (data) => {
    dispatch({ type: 'SET_SEARCH_DATA', payload: data });
  };

  const selectBus = (bus) => {
    dispatch({ type: 'SELECT_BUS', payload: bus });
  };

  const setBookingData = (data) => {
    dispatch({ type: 'SET_BOOKING_DATA', payload: data });
  };

  const confirmBooking = (details) => {
    dispatch({ type: 'CONFIRM_BOOKING', payload: details });
  };

  const resetBooking = () => {
    dispatch({ type: 'RESET_BOOKING' });
  };

  const goBack = (step) => {
    dispatch({ type: 'GO_BACK', payload: step });
  };

  const value = {
    ...state,
    setSearchData,
    selectBus,
    setBookingData,
    confirmBooking,
    resetBooking,
    goBack
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};