const express = require('express');
const router = express.Router();
const { createLesson, getLessons } = require('../controllers/lessonController');
const { getLessonSessions } = require('../controllers/sessionController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');

router.use(protect);

router.route('/')
  .post(authorize('mentor'), createLesson)
  .get(getLessons);

router.get('/:lessonId/sessions', getLessonSessions);

module.exports = router;
