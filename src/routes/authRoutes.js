const express = require('express');
const router = express.Router();
const { signup, login, me } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/auth/signup', signup);
router.post('/auth/login', login);
router.get('/me', protect, me);

module.exports = router;
