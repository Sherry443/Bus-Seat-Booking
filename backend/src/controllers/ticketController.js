const Ticket = require('../models/Ticket');
const Schedule = require('../models/BusSchedule');
const Bus = require('../models/Bus');
const { sendTicketEmail } = require('../utils/emailService'); // ⬅️ Import email utility
const User = require('../models/User'); // To get user email and name

// Book a seat with email confirmation
const bookSeat = async (req, res) => {
  const { scheduleId, seatNo } = req.body;

  // Check if seat is already booked
  const alreadyBooked = await Ticket.findOne({ 
    schedule: scheduleId, 
    seatNo, 
    isCancelled: false 
  });

  if (alreadyBooked) {
    return res.status(400).json({ message: 'Seat already booked' });
  }

  const ticket = new Ticket({
    schedule: scheduleId,
    seatNo,
    user: req.user._id
  });

  await ticket.save();

  // Fetch additional details for email
  const user = await User.findById(req.user._id);
  const schedule = await Schedule.findById(scheduleId).populate('bus');
  const bus = schedule.bus;

  // Create booking data for PDF and email
  const bookingData = {
    _id: ticket._id,
    userName: user.name,
    busName: bus.name,
    from: schedule.from,
    to: schedule.to,
   date: new Date(schedule.date).toDateString(),
    seats: [seatNo],
    totalFare: schedule.fare
  };

  // Send email with ticket PDF
  await sendTicketEmail(user.email, bookingData);

  res.status(201).json(ticket);
};



// Cancel booking
const cancelSeat = async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);

  if (!ticket) return res.status(404).json({ message: 'Ticket not found' });
  if (!ticket.user.equals(req.user._id)) return res.status(403).json({ message: 'Unauthorized' });

  ticket.isCancelled = true;
  await ticket.save();

  res.json({ message: 'Booking cancelled', ticket });
};

// Get booked seats for a schedule
const getBookedSeats = async (req, res) => {
  const { scheduleId } = req.params;

  const booked = await Ticket.find({ 
    schedule: scheduleId,
    isCancelled: false
  }).select('seatNo');

  const seats = booked.map(t => t.seatNo);
  res.json(seats);
};

module.exports = {
  bookSeat,
  cancelSeat,
  getBookedSeats
};
