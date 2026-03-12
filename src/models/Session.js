const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  lessonId: {
    type: mongoose.Schema.ObjectId,
    ref: 'Lesson',
    required: true,
  },
  date: {
    type: Date,
    required: [true, 'Please add a date'],
  },
  topic: {
    type: String,
    required: [true, 'Please add a topic'],
  },
  summary: {
    type: String,
    required: [true, 'Please add a summary'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Session', sessionSchema);
