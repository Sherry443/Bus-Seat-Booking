const Bus = require('../models/Bus');

const createBus = async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admins only' });

  const { name, capacity, baseRoute } = req.body;

  const bus = new Bus({
    name,
    capacity,
    baseRoute,
    createdBy: req.user._id
  });

  await bus.save();
  res.status(201).json(bus);
};

const getBuses = async (req, res) => {
  const buses = await Bus.find();
  res.json(buses);
};

module.exports = { createBus, getBuses };
