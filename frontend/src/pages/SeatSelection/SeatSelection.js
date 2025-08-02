import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../../context/BookingContext';
import { generateSeats, getSeatClass, calculateTotalPrice } from '../../utils/seatUtils';
import Button from '../../components/common/Button';

const SeatSelection = () => {
  const navigate = useNavigate();
  const { selectedBus, setBookingData, searchData } = useBooking();
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [seats] = useState(generateSeats(selectedBus?.seats || 40));

  const toggleSeat = (seatId) => {
    const seat = seats.find(s => s.id === seatId);
    if (seat.status === 'booked') return;

    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(id => id !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const handleBookSeats = () => {
    const totalPrice = calculateTotalPrice(selectedSeats, selectedBus.price);
    setBookingData({
      bus: selectedBus,
      selectedSeats,
      totalPrice,
      searchData
    });
    navigate('/checkout');
  };

  const handleBack = () => {
    navigate('/search-results');
  };

  if (!selectedBus) {
    navigate('/');
    return null;
  }

  const totalPrice = calculateTotalPrice(selectedSeats, selectedBus.price);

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
            ← Back to Results
          </Button>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-800">Select Seats</h1>
            <p className="text-gray-600">{selectedBus.name} - {selectedBus.type}</p>
          </div>
          <div></div>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">
          {/* Seat Map */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="text-center mb-6">
                <div className="bg-gray-800 text-white py-2 px-4 rounded-lg inline-block mb-4">
                  Driver
                </div>
              </div>

              {/* Legend */}
              <div className="flex justify-center gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gray-100 border-2 border-gray-300 rounded"></div>
                  <span className="text-sm">Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-green-500 border-2 border-green-600 rounded"></div>
                  <span className="text-sm">Selected</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-red-100 border-2 border-red-300 rounded"></div>
                  <span className="text-sm">Booked</span>
                </div>
              </div>

              {/* Seats Layout */}
              <div className="grid grid-cols-4 gap-4 max-w-xs mx-auto">
                {seats.map(seat => (
                  <div key={seat.id}>
                    <button
                      onClick={() => toggleSeat(seat.id)}
                      className={getSeatClass(seat, selectedSeats)}
                      disabled={seat.status === 'booked'}
                    >
                      {seat.number}
                    </button>
                    {seat.number % 4 === 2 && <div className="col-span-4 h-4"></div>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-8">
              <h3 className="text-xl font-bold text-gray-800 mb-6">Booking Summary</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Bus:</span>
                  <span className="font-medium">{selectedBus.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Type:</span>
                  <span className="font-medium">{selectedBus.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Selected Seats:</span>
                  <span className="font-medium">
                    {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Price per seat:</span>
                  <span className="font-medium">Rs. {selectedBus.price.toLocaleString()}</span>
                </div>
                <hr />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>Rs. {totalPrice.toLocaleString()}</span>
                </div>
              </div>

              <Button
                onClick={handleBookSeats}
                disabled={selectedSeats.length === 0}
                variant="success"
                className="w-full"
              >
                {selectedSeats.length === 0 
                  ? 'Select seats to continue' 
                  : `Book ${selectedSeats.length} Seat${selectedSeats.length > 1 ? 's' : ''}`
                }
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;