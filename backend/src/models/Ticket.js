const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  schedule: { type: mongoose.Schema.Types.ObjectId, ref: 'BusSchedule' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  seatNo: String, // e.g., "1A", "2C"
  isCancelled: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Ticket', ticketSchema);
