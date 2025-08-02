import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import Button from '../../components/common/Button';

const BookingSuccess = () => {
  const navigate = useNavigate();
  const { finalBooking, resetBooking } = useBooking();

  const handleGoHome = () => {
    resetBooking();
    navigate('/');
  };

  if (!finalBooking) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 to-blue-600 flex items-center justify-center">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-lg mx-4 text-center">
        <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <Check size={40} className="text-white" />
        </div>
        
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Booking Confirmed!</h1>
        <p className="text-gray-600 mb-8">Your bus ticket has been successfully booked.</p>
        
        <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left">
          <h3 className="font-bold text-gray-800 mb-4">Booking Details:</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Booking ID:</span>
              <span className="font-medium">{finalBooking.bookingId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Passenger:</span>
              <span className="font-medium">{finalBooking.passenger.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Phone:</span>
              <span className="font-medium">{finalBooking.passenger.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Email:</span>
              <span className="font-medium">{finalBooking.passenger.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Bus:</span>
              <span className="font-medium">{finalBooking.bus.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Route:</span>
              <span className="font-medium">{finalBooking.bus.from} → {finalBooking.bus.to}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Departure:</span>
              <span className="font-medium">{finalBooking.bus.departure}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Seats:</span>
              <span className="font-medium">{finalBooking.selectedSeats.join(', ')}</span>
            </div>
            <div className="flex justify-between border-t pt-2 mt-2">
              <span className="text-gray-600 font-medium">Total Paid:</span>
              <span className="font-bold text-green-600">Rs. {finalBooking.totalPrice.toLocaleString()}</span>
            </div>
          </div>
        </div>
        
        <div className="space-y-4">
          <p className="text-sm text-gray-500">
            A confirmation email has been sent to {finalBooking.passenger.email}
          </p>
          <p className="text-sm text-gray-500">
            Please arrive at the departure point 30 minutes before departure time.
          </p>
          
          <Button
            onClick={handleGoHome}
            variant="primary"
            className="w-full"
          >
            Book Another Ticket
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;