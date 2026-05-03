const request = require('supertest');
const express = require('express');
const chatRoutes = require('./chat');

const app = express();
app.use(express.json());
app.use('/api/chat', chatRoutes);

describe('POST /api/chat', () => {
  it('should return 400 if prompt is missing', async () => {
    const res = await request(app)
      .post('/api/chat')
      .send({ history: [] });
    
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty('error', 'Valid non-empty prompt string is required');
  });

  it('should return 400 if prompt is empty string', async () => {
    const res = await request(app)
      .post('/api/chat')
      .send({ prompt: '   ' });
    
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty('error', 'Valid non-empty prompt string is required');
  });

  it('should return 400 if prompt exceeds 500 characters', async () => {
    const longPrompt = 'a'.repeat(501);
    const res = await request(app)
      .post('/api/chat')
      .send({ prompt: longPrompt });
    
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty('error', 'Prompt is too long. Please limit to 500 characters.');
  });
  
  // Note: we don't test actual Gemini API calls here without mocking the GoogleGenerativeAI module.
});
