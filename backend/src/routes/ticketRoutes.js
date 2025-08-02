const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const ticketController = require('../controllers/ticketController');

// Book a seat
router.post('/book-seat', protect, ticketController.bookSeat);

// Cancel ticket
router.patch('/cancel-seat/:id', protect, ticketController.cancelSeat);

// Get booked seats (for frontend to show which seats are taken)
router.get('/booked-seats/:scheduleId', ticketController.getBookedSeats);

module.exports = router;
