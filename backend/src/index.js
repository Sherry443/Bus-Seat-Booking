const express = require('express');
const dotenv = require('dotenv');
const passport = require('passport');
const connectDB = require('./config/db');
const passportConfig = require('./config/passport');
const cors = require('cors');

// Routes
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes'); // ✅ ADD
const busRoutes = require('./routes/busRoutes');
const ticketRoutes = require('./routes/ticketRoutes');
const { protect } = require('./middlewares/authMiddleware');

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(passport.initialize());
passportConfig(passport);

// Routes
app.use("/auth", authRoutes);
app.use("/admin", adminRoutes); // ✅ REGISTER admin routes here

// Optional: Protected test route
app.get('/protected', protect, (req, res) => {
  res.json({ message: `Protected route accessed by ${req.user.email || req.user.id}` });
});
// bus routes
app.use('/', busRoutes);
// seat booing route
app.use('/seat', ticketRoutes);
// Home route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
