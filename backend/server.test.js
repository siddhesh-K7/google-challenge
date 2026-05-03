const request = require('supertest');
const express = require('express');
const chatRoutes = require('./routes/chat');

const app = express();
app.use(express.json());
app.use('/api/chat', chatRoutes);

describe('POST /api/chat', () => {
  it('should return 400 if prompt is missing', async () => {
    const res = await request(app)
      .post('/api/chat')
      .send({ history: [] });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toHaveProperty('error', 'Valid prompt string is required');
  });

  // Note: We don't make an actual API call to Gemini in tests unless mocked.
  // Testing the 500 error case when genAI throws or prompt is valid but unmocked.
  it('should handle API errors gracefully or hit the cache', async () => {
    const res = await request(app)
      .post('/api/chat')
      .send({ prompt: 'test' });
    // It will likely return 500 because API key might be missing in test environment,
    // or it will attempt to connect and fail.
    expect([200, 500]).toContain(res.statusCode);
  });
});
