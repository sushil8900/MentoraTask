const Booking = require('../models/Booking');
const Student = require('../models/Student');
const Lesson = require('../models/Lesson');


exports.createBooking = async (req, res, next) => {
  try {
    const { studentId, lessonId } = req.body;

    if (!studentId || !lessonId) {
      return res.status(400).json({ success: false, error: 'Please add studentId and lessonId' });
    }

    const student = await Student.findOne({ _id: studentId, parentId: req.user.id });

    if (!student) {
      return res.status(404).json({ success: false, error: 'No student found with this id or access denied' });
    }

    const lesson = await Lesson.findById(lessonId);
    if (!lesson) {
      return res.status(404).json({ success: false, error: 'No lesson found with this id' });
    }

    const existing = await Booking.findOne({ studentId, lessonId });
    if (existing) {
      return res.status(400).json({ success: false, error: 'Student is already booked for this lesson' });
    }

    const booking = await Booking.create({
      studentId,
      lessonId,
      parentId: req.user.id,
    });

    res.status(201).json({ success: true, data: booking });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getBookings = async (req, res, next) => {
  try {
    let bookings;

    if (req.user.role === 'parent') {
      
      bookings = await Booking.find({ parentId: req.user.id })
        .populate({
          path: 'studentId',
          populate: { path: 'userId', select: 'name email' }
        })
        .populate('lessonId', 'title description');
    } else if (req.user.role === 'student') {
      
      const student = await Student.findOne({ userId: req.user.id });
      if (!student) {
        return res.status(404).json({ success: false, error: 'Student profile not found' });
      }
      bookings = await Booking.find({ studentId: student._id })
        .populate({
          path: 'studentId',
          populate: { path: 'userId', select: 'name email' }
        })
        .populate('lessonId', 'title description');
    } else {
      return res.status(403).json({ success: false, error: 'Access denied' });
    }

    res.status(200).json({ success: true, count: bookings.length, data: bookings });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
