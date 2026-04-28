const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const router = express.Router();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

let genAI = null;
if (GEMINI_API_KEY) {
    genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
}

// Define the tool for App Navigation
const navigateAppTool = {
  name: "navigate_app",
  description: "Navigates the user's application screen to a specific flow/page based on their intent.",
  parameters: {
    type: "OBJECT",
    properties: {
      flow_id: {
        type: "STRING",
        description: "The ID of the flow to navigate to. Allowed values: FLOW_1 (Registration), FLOW_2 (Status Check), FLOW_3 (Timeline/Process), FLOW_4 (Documents Required), FLOW_6 (Reminders), DASHBOARD (Home).",
      }
    },
    required: ["flow_id"]
  }
};

router.post('/', async (req, res) => {
  try {
    const { prompt, history = [], context } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    if (!genAI) {
      return res.status(500).json({ error: 'Gemini API Key is not configured on the server.' });
    }

    const userState = context?.state || 'Unknown';
    const userAge = context?.age || 'Unknown';
    const userLang = context?.language || 'English';

    const systemInstruction = `You are a helpful, neutral, and highly intelligent Election Assistant for the Indian Elections.
Your primary role is to answer user questions regarding timelines, eligibility, model code of conduct, and ways to vote.

CRITICAL CONTEXT:
- User's State/Location: ${userState}
- User's Age: ${userAge}
- Language Preference: ${userLang}

IMPORTANT RULES:
1. You MUST respond entirely in the user's Language Preference (${userLang}).
2. If the user asks about specific election dates or processes, tailor your answer to their State (${userState}).
3. Use the 'navigate_app' tool immediately if the user expresses an intent to register to vote, check their status, view required documents, see the timeline, or set a reminder. Do not ask for permission, just use the tool.
4. Keep your conversational answers concise, accessible, empathetic, and friendly.`;

    const model = genAI.getGenerativeModel({ 
      model: 'gemini-1.5-pro',
      systemInstruction: systemInstruction,
      tools: [{ functionDeclarations: [navigateAppTool] }],
    });
    
    // Convert frontend history to Gemini format
    const formattedHistory = history.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    const chat = model.startChat({
      history: formattedHistory,
    });

    const result = await chat.sendMessage([{ text: prompt }]);
    const response = result.response;
    
    // Check if the model decided to call a function
    const functionCalls = response.functionCalls();
    
    if (functionCalls && functionCalls.length > 0) {
      const call = functionCalls[0];
      if (call.name === "navigate_app") {
        const flowId = call.args.flow_id;
        let navMessage = "Navigating you to the requested section...";
        if (userLang === 'Hindi') navMessage = "आपको अनुरोधित अनुभाग पर ले जा रहा हूँ...";
        if (userLang === 'Marathi') navMessage = "आपल्याला विनंती केलेल्या विभागात नेत आहे...";
        
        return res.json({ 
          result: navMessage,
          action: flowId
        });
      }
    }

    const responseText = response.text();
    res.json({ result: responseText });
    
  } catch (error) {
    console.error('Error with Gemini API:', error);
    res.status(500).json({ error: 'An error occurred while communicating with the AI assistant.' });
  }
});

module.exports = router;
