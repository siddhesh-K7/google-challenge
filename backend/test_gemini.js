const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function run() {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    const result = await model.generateContent('Hi');
    console.log("gemini-pro success:", result.response.text());
  } catch (e) {
    console.error("gemini-pro error:", e.status, e.statusText);
  }
  
  try {
    const model2 = genAI.getGenerativeModel({ model: 'models/gemini-1.5-pro' });
    const result2 = await model2.generateContent('Hi');
    console.log("models/gemini-1.5-pro success:", result2.response.text());
  } catch (e) {
    console.error("models/gemini-1.5-pro error:", e.status, e.statusText);
  }
}

run();
