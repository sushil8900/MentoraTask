const Student = require('../models/Student');
const User = require('../models/User');

exports.createStudent = async (req, res, next) => {
  let createdUserId = null;

  try {
    const { name, email, password, age } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, error: 'Please provide name, email, and password' });
    }

    if (age && (age < 5 || age > 18)) {
      return res.status(400).json({ success: false, error: 'Age must be between 5 and 18' });
    }

    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, error: 'Please provide a valid email' });
    }

    if (password.length < 6) {
      return res.status(400).json({ success: false, error: 'Password must be at least 6 characters' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, error: 'Email already registered' });
    }

   
    const studentUser = await User.create({
      name,
      email,
      password,
      role: 'student',
      parentId: req.user.id,
    });

    createdUserId = studentUser._id;


    const student = await Student.create({
      userId: studentUser._id,
      age,
      parentId: req.user.id,
    });

    res.status(201).json({
      success: true,
      message: 'Student account created successfully. Student can now login with their credentials.',
      data: {
        id: student._id,
        userId: studentUser._id,
        name: studentUser.name,
        email: studentUser.email,
        age: student.age,
      },
    });
  } catch (err) {
    // If student creation failed but user was created, clean up the user
    if (createdUserId) {
      try {
        await User.findByIdAndDelete(createdUserId);
        console.log(`Cleaned up orphaned user: ${createdUserId}`);
      } catch (cleanupErr) {
        console.error('Error cleaning up user:', cleanupErr);
      }
    }
    
    res.status(500).json({ success: false, error: err.message });
  }
};


exports.getStudents = async (req, res, next) => {
  try {
    const students = await Student.find({ parentId: req.user.id }).populate('userId', 'name email');

    const formattedStudents = students.map(student => ({
      id: student._id,
      userId: student.userId._id,
      name: student.userId.name,
      email: student.userId.email,
      age: student.age,
      createdAt: student.createdAt,
    }));

    res.status(200).json({ success: true, count: formattedStudents.length, data: formattedStudents });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
