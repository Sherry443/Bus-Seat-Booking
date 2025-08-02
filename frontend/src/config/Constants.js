
// Data transformation helpers
export const transformBusData = (backendBus) => {
  // Transform backend bus data to frontend format
  return {
    id: backendBus._id || backendBus.id,
    name: backendBus.name || backendBus.operatorName,
    from: backendBus.from || backendBus.origin,
    to: backendBus.to || backendBus.destination,
    departure: backendBus.departure || backendBus.departureTime,
    arrival: backendBus.arrival || backendBus.arrivalTime,
    duration: backendBus.duration || calculateDuration(backendBus.departureTime, backendBus.arrivalTime),
    price: backendBus.price || backendBus.fare,
    seats: backendBus.seats || backendBus.totalSeats,
    available: backendBus.available || backendBus.availableSeats,
    type: backendBus.type || backendBus.busType,
    scheduleId: backendBus.scheduleId
  };
};

export const transformScheduleData = (backendSchedule) => {
  return {
    id: backendSchedule._id || backendSchedule.id,
    busId: backendSchedule.busId,
    route: backendSchedule.route,
    departureTime: backendSchedule.departureTime,
    arrivalTime: backendSchedule.arrivalTime,
    date: backendSchedule.date,
    availableSeats: backendSchedule.availableSeats,
    totalSeats: backendSchedule.totalSeats,
    fare: backendSchedule.fare
  };
};

// Helper function to calculate duration
const calculateDuration = (departure, arrival) => {
  if (!departure || !arrival) return 'N/A';
  
  try {
    const depTime = new Date(`1970-01-01T${departure}`);
    const arrTime = new Date(`1970-01-01T${arrival}`);
    
    // Handle next day arrival
    if (arrTime < depTime) {
      arrTime.setDate(arrTime.getDate() + 1);
    }
    
    const diffMs = arrTime - depTime;
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${hours}h${minutes > 0 ? ` ${minutes}m` : ''}`;
  } catch (error) {
    return 'N/A';
  }
};

// Error messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Please login to continue.',
  BOOKING_FAILED: 'Booking failed. Please try again.',
  SEAT_UNAVAILABLE: 'Selected seat is no longer available.',
  INVALID_DATA: 'Invalid data provided.',
  SERVER_ERROR: 'Server error. Please try again later.'
};

// API endpoints
export const ENDPOINTS = {
  BUSES: '/bus',
  AVAILABLE_BUSES: '/available-buses',
  SCHEDULE: '/schedule',
  BOOK_SEAT: '/book-seat',
  CANCEL_SEAT: '/cancel-seat',
  BOOKED_SEATS: '/booked-seats'
};

export const API_BASE_URL = 'http://localhost:5000';
export const API_ENDPOINTS = {
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  REFRESH_TOKEN: '/auth/refresh',
  LOGOUT: '/auth/logout',
  USER_PROFILE: '/user/profile'
};

export const AUTH_STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_DATA: 'user_data'
};

export const VALIDATION_RULES = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD_MIN_LENGTH: 6,
  NAME_MIN_LENGTH: 2
};
