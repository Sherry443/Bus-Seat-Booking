import { VALIDATION_RULES } from '../config/Constants';

export const validateSearchForm = (searchData) => {
  const errors = {};
  
  if (!searchData.from) {
    errors.from = 'Please select departure city';
  }
  if (!searchData.to) {
    errors.to = 'Please select destination city';
  }
  if (!searchData.date) {
    errors.date = 'Please select travel date';
  }
  if (searchData.from === searchData.to) {
    errors.to = 'Destination must be different from departure';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const validatePassengerForm = (passengerInfo) => {
  const errors = {};
  
  if (!passengerInfo.name?.trim()) {
    errors.name = 'Name is required';
  }
  
  if (!passengerInfo.phone?.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!/^03\d{2}-?\d{7}$/.test(passengerInfo.phone.replace(/\s/g, ''))) {
    errors.phone = 'Please enter a valid Pakistani phone number';
  }
  
  if (!passengerInfo.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(passengerInfo.email)) {
    errors.email = 'Please enter a valid email address';
  }
  
  if (passengerInfo.cnic && !/^\d{5}-?\d{7}-?\d$/.test(passengerInfo.cnic.replace(/\s/g, ''))) {
    errors.cnic = 'Please enter a valid CNIC format';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const formatPhoneNumber = (phone) => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 11 && cleaned.startsWith('03')) {
    return `${cleaned.slice(0, 4)}-${cleaned.slice(4)}`;
  }
  return phone;
};

export const formatCNIC = (cnic) => {
  const cleaned = cnic.replace(/\D/g, '');
  if (cleaned.length === 13) {
    return `${cleaned.slice(0, 5)}-${cleaned.slice(5, 12)}-${cleaned.slice(12)}`;
  }
  return cnic;
};



export const validators = {
  email: (email) => {
    if (!email) return 'Email is required';
    if (!VALIDATION_RULES.EMAIL_REGEX.test(email)) {
      return 'Please enter a valid email address';
    }
    return '';
  },

  password: (password) => {
    if (!password) return 'Password is required';
    if (password.length < VALIDATION_RULES.PASSWORD_MIN_LENGTH) {
      return `Password must be at least ${VALIDATION_RULES.PASSWORD_MIN_LENGTH} characters long`;
    }
    return '';
  },

  confirmPassword: (password, confirmPassword) => {
    if (!confirmPassword) return 'Please confirm your password';
    if (password !== confirmPassword) return 'Passwords do not match';
    return '';
  },

  name: (name) => {
    if (!name) return 'Name is required';
    if (name.length < VALIDATION_RULES.NAME_MIN_LENGTH) {
      return `Name must be at least ${VALIDATION_RULES.NAME_MIN_LENGTH} characters long`;
    }
    return '';
  }
};