const express = require('express');
const NodeCache = require('node-cache');

const router = express.Router();

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || process.env.GEMINI_API_KEY;

// Initialize cache with 10 minutes TTL and memory limit
const cache = new NodeCache({ stdTTL: 600, maxKeys: 1000 });

// Define the tool for App Navigation in OpenAI Format (used by OpenRouter)
const navigateAppTool = {
  type: "function",
  function: {
    name: "navigate_app",
    description: "Navigates the user's application screen to a specific flow/page based on their intent.",
    parameters: {
      type: "object",
      properties: {
        flow_id: {
          type: "string",
          description: "The ID of the flow to navigate to. Allowed values: FLOW_1 (Registration), FLOW_2 (Status Check), FLOW_3 (Timeline/Process), FLOW_4 (Documents Required), FLOW_6 (Reminders), DASHBOARD (Home).",
        }
      },
      required: ["flow_id"]
    }
  }
};

router.post('/', async (req, res) => {
  try {
    const { prompt, history = [], context } = req.body;

    if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
      return res.status(400).json({ error: 'Valid non-empty prompt string is required' });
    }

    if (prompt.length > 500) {
      return res.status(400).json({ error: 'Prompt is too long. Please limit to 500 characters.' });
    }

    if (!OPENROUTER_API_KEY) {
      return res.status(500).json({ error: 'OpenRouter API Key is not configured on the server.' });
    }

    const userState = context?.state || 'Unknown';
    const userAge = context?.age || 'Unknown';
    const userLang = context?.language || 'English';

    // Generate a cache key based on state, language, and the current prompt
    const cacheKey = `chat_${userState}_${userLang}_${prompt.toLowerCase().trim()}`;
    const cachedResponse = cache.get(cacheKey);
    if (cachedResponse) {
      return res.json(cachedResponse);
    }

    const systemInstruction = `You are a helpful, neutral, and highly intelligent Election Assistant for the Indian Elections.
Your primary role is to answer user questions regarding timelines, eligibility, model code of conduct, and ways to vote.

CRITICAL CONTEXT:
- User's State/Location: ${userState}
- User's Age: ${userAge}
- Language Preference: ${userLang}

IMPORTANT RULES:
1. Language: You MUST respond entirely in the user's Language Preference (${userLang}).
2. Relevance: If the user asks about specific election dates or processes, strictly tailor your answer to their State (${userState}).
3. App Integration: Use the 'navigate_app' tool IMMEDIATELY if the user expresses an intent to register to vote, check their status, view required documents, see the timeline, or set a reminder. Do not ask for permission, just use the tool.
4. Tone & Style: Keep your conversational answers concise, accessible, empathetic, and friendly. Use Markdown formatting like **bold text**, bullet points, and short paragraphs to make the information easy to digest.`;

    // Convert frontend history to OpenRouter (OpenAI) format
    const messages = [
      { role: "system", content: systemInstruction }
    ];

    history.forEach(msg => {
      messages.push({
        role: msg.role === 'assistant' ? 'assistant' : 'user',
        content: msg.content || ''
      });
    });

    // Add current prompt
    messages.push({ role: "user", content: prompt });

    // Call OpenRouter API
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "anthropic/claude-sonnet-4.6",
        messages: messages,
        tools: [navigateAppTool],
        tool_choice: "auto",
        max_tokens: 1000
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("OpenRouter API Error:", errorData);
      throw { status: response.status, data: errorData };
    }

    const result = await response.json();
    const messageInfo = result.choices[0]?.message;

    // Check if the model decided to call a function (tool_calls in OpenRouter)
    if (messageInfo?.tool_calls && messageInfo.tool_calls.length > 0) {
      const toolCall = messageInfo.tool_calls[0];
      if (toolCall.function?.name === "navigate_app") {
        try {
          const args = JSON.parse(toolCall.function.arguments);
          const flowId = args.flow_id;
          
          let navMessage = "Navigating you to the requested section...";
          if (userLang === 'Hindi') navMessage = "आपको अनुरोधित अनुभाग पर ले जा रहा हूँ...";
          if (userLang === 'Marathi') navMessage = "आपल्याला विनंती केलेल्या विभागात नेत आहे...";
          if (userLang === 'Tamil') navMessage = "கோரிய பகுதிக்கு உங்களை அழைத்துச் செல்கிறது...";
          if (userLang === 'Telugu') navMessage = "అభ్యర్థించిన విభాగానికి మిమ్మల్ని నావిగేట్ చేస్తోంది...";
          if (userLang === 'Bengali') navMessage = "অনুরোধ করা বিভাগে আপনাকে নেভিগেট করা হচ্ছে...";
          
          const jsonResponse = { 
            result: navMessage,
            action: flowId
          };
          cache.set(cacheKey, jsonResponse);
          return res.json(jsonResponse);
        } catch (e) {
          console.error("Failed to parse tool arguments:", e);
        }
      }
    }

    const responseText = messageInfo?.content || "I'm sorry, I couldn't generate a response.";
    const jsonResponse = { result: responseText };
    
    // Only cache if it's a valid successful response
    if (responseText && responseText.length > 0 && responseText !== "I'm sorry, I couldn't generate a response.") {
      cache.set(cacheKey, jsonResponse);
    }
    
    res.json(jsonResponse);

  } catch (error) {
    console.error('Error with OpenRouter API:', error);
    
    let errorMessage = 'An error occurred while communicating with the AI assistant via OpenRouter.';
    let statusCode = 500;
    
    if (error?.status === 429 || error?.data?.error?.code === 429) {
      errorMessage = 'API Quota Exceeded: The AI is receiving too many requests right now. Please wait about a minute and try again.';
      statusCode = 429;
    } else if (error?.status === 404) {
      errorMessage = 'Model Not Found: Please verify your OpenRouter model access.';
      statusCode = 404;
    } else if (error?.data?.error?.message) {
      errorMessage = error.data.error.message;
      statusCode = error.status || 500;
    }
    
    res.status(statusCode).json({ error: errorMessage, code: statusCode });
  }
});

module.exports = router;
