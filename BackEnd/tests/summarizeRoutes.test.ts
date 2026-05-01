import request from 'supertest';
import express from 'express';
import summarizeRoutes from '../src/routes/summarizeRoutes';
import OpenAI from 'openai';

describe('POST /summarize', () => {
  let app: express.Express;
  let createMock: jest.SpyInstance;

  beforeAll(() => {
    app = express();
    app.use(express.json());
    app.use('/summarize', summarizeRoutes);
  });

  afterEach(() => {
    if (createMock) createMock.mockRestore();
  });

  it('should return 400 if content is missing', async () => {
    const res = await request(app)
      .post('/summarize')
      .send({});
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  it('should return 500 if OpenAI response is empty', async () => {
    createMock = jest.spyOn(OpenAI.prototype.chat.completions, 'create').mockResolvedValue({
      choices: [
        {
          message: {
            content: null,
            role: 'assistant',
            refusal: undefined
          }
        }
      ]
    } as any);
    const res = await request(app)
      .post('/summarize')
      .send({ content: 'Test entry.' });
    expect(res.status).toBe(500);
    expect(res.body).toHaveProperty('error');
  });

  it('should return 500 if OpenAI throws error', async () => {
    createMock = jest.spyOn(OpenAI.prototype.chat.completions, 'create').mockRejectedValue(new Error('OpenAI error'));
    const res = await request(app)
      .post('/summarize')
      .send({ content: 'Test entry.' });
    expect(res.status).toBe(500);
    expect(res.body).toHaveProperty('error');
  });
});
