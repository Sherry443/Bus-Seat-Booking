const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ✅ Register User
const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const allowedRoles = ['user', 'admin', 'operator'];
    const selectedRole = allowedRoles.includes(role) ? role : 'user';

    if (selectedRole !== 'user') {
      return res.status(403).json({ message: "You cannot register as admin/operator directly." });
    }

    const userExist = await User.findOne({ email });
    if (userExist) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role: selectedRole,
    });

    await newUser.save();

    res.status(201).json({ message: `User registered successfully as ${selectedRole}` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Login User
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    const payload = { id: user._id, name: user.name, role: user.role };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1d" });

    res.json({ token, user: payload });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Get All Users
const getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

// ✅ Get User by ID
const getUserById = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
};

// ✅ Update User
const updateUser = async (req, res) => {
  const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
};

// ✅ Delete User
const deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.status(204).end();
};

// ✅ Export all
module.exports = {
  register,
  login,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
};
