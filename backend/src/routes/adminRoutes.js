const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const roleMiddlewares = require('../middlewares/roleMiddleware');
const User = require('../models/User');
const bcrypt = require('bcrypt');

// 👤 Admin-only dashboard
router.get('/admin-dashboard', protect, roleMiddlewares('admin'), (req, res) => {
  res.json({ message: `Welcome Admin ${req.user.name}` });
});

// 👤 Operator-only access
router.get('/operator-only', protect, roleMiddlewares('operator'), (req, res) => {
  res.json({ message: `Operator access granted to ${req.user.name}` });
});

// ✅ Route to allow Admins to create other Admin/Operator/User
router.post('/create-user', protect, roleMiddlewares('admin'), async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const allowedRoles = ['user', 'admin', 'operator'];
    if (!allowedRoles.includes(role)) {
      return res.status(400).json({ message: "Invalid role" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, email, password: hashedPassword, role });

    await newUser.save();
    res.status(201).json({ message: `User created as ${role}` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Route to allow Admins to change user roles
router.patch('/user/:id/role', protect, roleMiddlewares('admin'), async (req, res) => {
  try {
    const { id } = req.params;
    const { newRole } = req.body;

    const allowedRoles = ['user', 'admin', 'operator'];
    if (!allowedRoles.includes(newRole)) {
      return res.status(400).json({ message: "Invalid role specified" });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.role = newRole;
    await user.save();

    res.json({ message: `Role updated to ${newRole}`, user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
