import { SEAT_STATUS, SEAT_TYPES } from '../config/Constants';

export const generateSeats = (totalSeats) => {
  const seats = [];
  for (let i = 1; i <= totalSeats; i++) {
    seats.push({
      id: i,
      number: i,
      status: Math.random() > 0.7 ? SEAT_STATUS.BOOKED : SEAT_STATUS.AVAILABLE,
      type: i <= 4 ? SEAT_TYPES.FRONT : i > totalSeats - 4 ? SEAT_TYPES.BACK : SEAT_TYPES.MIDDLE
    });
  }
  return seats;
};

export const getSeatClass = (seat, selectedSeats = []) => {
  let baseClass = "w-12 h-12 rounded-lg border-2 cursor-pointer transition-all duration-200 flex items-center justify-center text-sm font-medium ";
  
  if (seat.status === SEAT_STATUS.BOOKED) {
    return baseClass + "bg-red-100 border-red-300 text-red-600 cursor-not-allowed";
  } else if (selectedSeats.includes(seat.id)) {
    return baseClass + "bg-green-500 border-green-600 text-white transform scale-110";
  } else {
    return baseClass + "bg-gray-100 border-gray-300 hover:bg-blue-100 hover:border-blue-400 text-gray-700";
  }
};

export const calculateTotalPrice = (selectedSeats, pricePerSeat) => {
  return selectedSeats.length * pricePerSeat;
};