const express = require('express');
const router = express.Router();
const { createSession } = require('../controllers/sessionController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.use(protect);
router.use(authorize('mentor'));

router.route('/')
  .post(createSession);

module.exports = router;
