const Lesson = require('../models/Lesson');


exports.createLesson = async (req, res, next) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({ success: false, error: 'Please add a title and description' });
    }

    const lesson = await Lesson.create({
      title,
      description,
      mentorId: req.user.id,
    });

    res.status(201).json({ success: true, data: lesson });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getLessons = async (req, res, next) => {
  try {
    const lessons = await Lesson.find().populate('mentorId', 'name email');
    res.status(200).json({ success: true, count: lessons.length, data: lessons });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
