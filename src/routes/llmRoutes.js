const express = require('express');
const rateLimit = require('express-rate-limit');
const router = express.Router();
const { summarize } = require('../controllers/llmController');
const { protect } = require('../middleware/authMiddleware');

// Define rate limit for LLM endpoint (e.g. 5 requests per minute per IP)
const llmLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 5, // Limit each IP to 5 requests per windowMs
  message: {
    success: false,
    error: 'Too many summarization requests. Please try again after a minute.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

router.use(protect);

router.post('/summarize', llmLimiter, summarize);

module.exports = router;
