const express = require('express');
const router = express.Router();
const { createBooking, getBookings } = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.use(protect);


router.post('/', authorize('parent'), createBooking);


router.get('/', authorize('parent', 'student'), getBookings);

module.exports = router;
