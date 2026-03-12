const { summarizeText } = require('../utils/llmClient');


exports.summarize = async (req, res, next) => {
  try {
    const { text } = req.body;

    // Validatiionn
    if (!text || text.trim().length === 0) {
      return res.status(400).json({ success: false, error: 'Text is required and cannot be empty' });
    }

    if (text.length < 50) {
      return res.status(400).json({ success: false, error: 'Text is too short (minimum 50 characters required)' });
    }

    if (text.length > 10000) {
       return res.status(413).json({ success: false, error: 'Text is too large (maximum 10,000 characters allowed)' });
    }

    const { summary, model } = await summarizeText(text);

    res.status(200).json({
      success: true,
      summary,
      model,
    });
  } catch (err) {
    res.status(err.message.includes('LLM') ? 502 : 500).json({
      success: false,
      error: err.message,
    });
  }
};
