const express = require('express');
const router = express.Router();
const { createStudent, getStudents } = require('../controllers/studentController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.use(protect);
router.use(authorize('parent'));

router.route('/')
  .post(createStudent)
  .get(getStudents);

module.exports = router;
