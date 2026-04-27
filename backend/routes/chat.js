const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const router = express.Router();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

let genAI = null;
if (GEMINI_API_KEY) {
    genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
}

router.post('/', async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    if (!genAI) {
      return res.status(500).json({ error: 'Gemini API Key is not configured on the server.' });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-pro' });
    
    const contextPrompt = `You are a helpful, neutral, and informative Election Assistant for the Indian Elections.
Answer user questions regarding timelines, eligibility, the model code of conduct, ways to vote, and details about the Election Commission of India. Keep answers concise, accessible, and friendly.

User Question: ${prompt}`;

    const result = await model.generateContent(contextPrompt);
    const responseText = result.response.text();

    res.json({ result: responseText });
  } catch (error) {
    console.error('Error with Gemini API:', error);
    res.status(500).json({ error: 'An error occurred while communicating with the AI assistant.' });
  }
});

module.exports = router;
