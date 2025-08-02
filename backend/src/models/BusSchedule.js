const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema({
  bus: { type: mongoose.Schema.Types.ObjectId, ref: 'Bus' },
  route: {
    from: String,
    to: String
  },
  departureTime: String, // "14:00"
  date: String, // "2025-08-03"
  operator: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

module.exports = mongoose.model('BusSchedule', scheduleSchema);
