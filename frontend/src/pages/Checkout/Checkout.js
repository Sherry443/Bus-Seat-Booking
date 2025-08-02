import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import { validatePassengerForm, formatPhoneNumber, formatCNIC } from '../../utils/validators';
import Button from '../../components/common/Button';

const Checkout = () => {
  const navigate = useNavigate();
  const { bookingData, confirmBooking } = useBooking();
  const [passengerInfo, setPassengerInfo] = useState({
    name: '',
    phone: '',
    email: '',
    cnic: ''
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (field, value) => {
    let formattedValue = value;
    
    // Auto-format phone and CNIC
    if (field === 'phone') {
      formattedValue = formatPhoneNumber(value);
    } else if (field === 'cnic') {
      formattedValue = formatCNIC(value);
    }
    
    setPassengerInfo(prev => ({
      ...prev,
      [field]: formattedValue
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleConfirm = () => {
    const validation = validatePassengerForm(passengerInfo);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const finalBooking = {
      ...bookingData,
      passenger: passengerInfo,
      bookingId: 'BK' + Date.now(),
      bookingDate: new Date().toISOString()
    };
    
    confirmBooking(finalBooking);
    navigate('/booking-success');
  };

  const handleBack = () => {
    navigate('/seat-selection');
  };

  if (!bookingData) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            onClick={handleBack}
            variant="ghost"
            size="small"
          >
            ← Back to Seat Selection
          </Button>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-800">Checkout</h1>
            <p className="text-gray-600">Complete your booking</p>
          </div>
          <div></div>
        </div>

        <div className="max-w-4xl mx-auto grid lg:grid-cols-2 gap-8">
          {/* Passenger Information */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Passenger Information</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-gray-600 font-medium mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input 
                  type="text"
                  className={`w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.name ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                  value={passengerInfo.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Enter your full name"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
              </div>
              
              <div>
                <label className="block text-gray-600 font-medium mb-2">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input 
                  type="tel"
                  className={`w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                  value={passengerInfo.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  placeholder="03XX-XXXXXXX"
                />
                {errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                )}
              </div>
              
              <div>
                <label className="block text-gray-600 font-medium mb-2">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input 
                  type="email"
                  className={`w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.email ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                  value={passengerInfo.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="your@email.com"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>
              
              <div>
                <label className="block text-gray-600 font-medium mb-2">
                  CNIC (Optional)
                </label>
                <input 
                  type="text"
                  className={`w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    errors.cnic ? 'border-red-300 bg-red-50' : 'border-gray-300'
                  }`}
                  value={passengerInfo.cnic}
                  onChange={(e) => handleInputChange('cnic', e.target.value)}
                  placeholder="XXXXX-XXXXXXX-X"
                />
                {errors.cnic && (
                  <p className="text-red-500 text-sm mt-1">{errors.cnic}</p>
                )}
              </div>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Booking Summary</h3>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Bus Service:</span>
                <span className="font-medium">{bookingData.bus.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Route:</span>
                <span className="font-medium">{bookingData.bus.from} → {bookingData.bus.to}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Departure:</span>
                <span className="font-medium">{bookingData.bus.departure}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Seat Numbers:</span>
                <span className="font-medium">{bookingData.selectedSeats.join(', ')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Number of Seats:</span>
                <span className="font-medium">{bookingData.selectedSeats.length}</span>
              </div>
              <hr />
              <div className="flex justify-between text-lg font-bold">
                <span>Total Amount:</span>
                <span>Rs. {bookingData.totalPrice.toLocaleString()}</span>
              </div>
            </div>

            <Button
              onClick={handleConfirm}
              disabled={!passengerInfo.name || !passengerInfo.phone || !passengerInfo.email}
              variant="success"
              className="w-full"
              icon={<CreditCard size={20} />}
            >
              Confirm Booking
            </Button>
            
            <p className="text-sm text-gray-500 text-center mt-4">
              * Required fields must be filled
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;