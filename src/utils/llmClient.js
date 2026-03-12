const { GoogleGenAI } = require('@google/genai');

const summarizeText = async (text) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const model = 'gemini-3-flash-preview';

    const prompt = `Please summarize the following text in 3 to 6 bullet points or a short paragraph (max 120 words). Be concise and professional.
    Text: ${text}`;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    const summary = response.text;

    return {
      summary,
      model: model,
    };
  } catch (err) {
    console.error(`LLM Error: ${err.message}`);
    throw new Error('Failed to generate summary from LLM');
  }
};

module.exports = { summarizeText };
