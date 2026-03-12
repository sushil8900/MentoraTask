const Session = require('../models/Session');
const Lesson = require('../models/Lesson');


exports.createSession = async (req, res, next) => {
  try {
    const { lessonId, date, topic, summary } = req.body;

    if (!lessonId || !date || !topic || !summary) {
      return res.status(400).json({ success: false, error: 'Please add all required fields: lessonId, date, topic, summary' });
    }

    const lesson = await Lesson.findOne({ _id: lessonId, mentorId: req.user.id });
    if (!lesson) {
      return res.status(404).json({ success: false, error: 'No lesson found with this id belonging to the current mentor user' });
    }

    const session = await Session.create({
      lessonId,
      date,
      topic,
      summary,
    });

    res.status(201).json({ success: true, data: session });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// @desc    Get all sessions for a specific lesson
// @route   GET /api/lessons/:lessonId/sessions
// @access  Private
exports.getLessonSessions = async (req, res, next) => {
  try {
    const sessions = await Session.find({ lessonId: req.params.lessonId });
    res.status(200).json({ success: true, count: sessions.length, data: sessions });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
