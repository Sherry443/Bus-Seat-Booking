const Schedule = require('../models/BusSchedule');

const assignBus = async (req, res) => {
  if (req.user.role !== 'operator') return res.status(403).json({ message: 'Only operators can assign' });

  const { busId, from, to, departureTime, date } = req.body;

  const schedule = new Schedule({
    bus: busId,
    route: { from, to },
    departureTime,
    date,
    operator: req.user._id
  });

  await schedule.save();
  res.status(201).json(schedule);
};

// For user to see available buses
const getAvailableBuses = async (req, res) => {
  const { from, to, date } = req.query;

  const buses = await Schedule.find({ 
    'route.from': from,
    'route.to': to,
    date 
  }).populate('bus');

  res.json(buses);
};

module.exports = { assignBus, getAvailableBuses };
