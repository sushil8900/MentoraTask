const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Routes
const auth = require('./routes/authRoutes');
const students = require('./routes/studentRoutes');
const lessons = require('./routes/lessonRoutes');
const bookings = require('./routes/bookingRoutes');
const sessions = require('./routes/sessionRoutes');
const llm = require('./routes/llmRoutes');

app.use('/', auth);
app.use('/students', students);
app.use('/lessons', lessons);
app.use('/bookings', bookings);
app.use('/sessions', sessions);
app.use('/llm', llm);

// Welcome route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Mentorship Platform API' });
});

module.exports = app;
