const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/authMiddleware');
const authorizeRoles = require('../middlewares/roleMiddleware');

const busController = require('../controllers/busController');
const scheduleController = require('../controllers/scheduleController');

// ✅ Admin creates bus
router.post('/bus', protect, authorizeRoles('admin'), busController.createBus);

// ✅ View all buses
router.get('/bus', protect, busController.getBuses);

// ✅ Operator assigns bus to route & time
router.post('/schedule', protect, authorizeRoles('operator'), scheduleController.assignBus);

// ✅ Passenger searches available buses
router.get('/available-buses', scheduleController.getAvailableBuses);

module.exports = router;
