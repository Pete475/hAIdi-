import express, { Request, Response } from 'express'; 
import OpenAI from 'openai' 
import dotenv from 'dotenv'; 
import { verifyToken } from '../controllers/authMiddleware';

dotenv.config(); 
const router = express.Router(); 

interface SummarizeRequest extends Request {
  body: {
    content: string;
  };
}

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
}); 

router.post('/', verifyToken, async (req: SummarizeRequest, res: Response) => {
  const { content } = req.body;
  console.log('Received content:', content);

    if (!content) {

        return res.status(400).json({
            error: "Missing Content"
        }); 
    }

     try {
      const response = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: `You are a bot that takes in a journal entry and generates a summary and a one word mood that represents the entry. Summaries should be 1-2 sentences. Mood should be a number that matches the id for the mood in the following array of objects: [
  { id: 1, mood: 'happy', emoji: '😊' },
  { id: 2, mood: 'sad', emoji: '😢' },
  { id: 3, mood: 'anxious', emoji: '😰' },
  { id: 4, mood: 'overwhelmed', emoji: '🥵' },
  { id: 5, mood: 'grateful', emoji: '🙏' },
  { id: 6, mood: 'angry', emoji: '😡' },
  { id: 7, mood: 'hopeful', emoji: '🌈' },
  { id: 8, mood: 'lonely', emoji: '😔' },
  { id: 9, mood: 'excited', emoji: '🤩' },
  { id: 10, mood: 'tired', emoji: '😴' },
  { id: 11, mood: 'curious', emoji: '🧐' },
  { id: 12, mood: 'confused', emoji: '😕' },
  { id: 13, mood: 'peaceful', emoji: '🕊️' },
  { id: 14, mood: 'bored', emoji: '🥱' },
  { id: 15, mood: 'guilty', emoji: '😓' },
  { id: 16, mood: 'content', emoji: '😌' },
  { id: 17, mood: 'stressed', emoji: '😫' },
  { id: 18, mood: 'motivated', emoji: '🔥' },
  { id: 19, mood: 'apathetic', emoji: '😐' },
  { id: 20, mood: 'jealous', emoji: '😒' },
  { id: 21, mood: 'numb', emoji: '🧊' },
  { id: 22, mood: 'playful', emoji: '😜' },
  { id: 23, mood: 'ashamed', emoji: '😳' },
  { id: 24, mood: 'nostalgic', emoji: '📸' },
  { id: 25, mood: 'calm', emoji: '🌿' },
  { id: 26, mood: 'frustrated', emoji: '😠' },
  { id: 27, mood: 'worried', emoji: '😟' },
  { id: 28, mood: 'relieved', emoji: '😮‍💨' },
  { id: 29, mood: 'embarrassed', emoji: '🙈' },
  { id: 30, mood: 'determined', emoji: '💪' },
  { id: 31, mood: 'inspired', emoji: '💡' },
  { id: 32, mood: 'helpless', emoji: '😩' },
  { id: 33, mood: 'connected', emoji: '🤝' },
  { id: 34, mood: 'isolated', emoji: '🚪' },
  { id: 35, mood: 'proud', emoji: '🏆' },
  { id: 36, mood: 'irritated', emoji: '😤' },
  { id: 37, mood: 'energetic', emoji: '⚡' },
  { id: 38, mood: 'disappointed', emoji: '😞' },
  { id: 39, mood: 'loving', emoji: '❤️' },
  { id: 40, mood: 'scared', emoji: '😱' },
  { id: 41, mood: 'resentful', emoji: '🤬' },
  { id: 42, mood: 'hopeful', emoji: '✨' },
  { id: 43, mood: 'doubtful', emoji: '🤔' },
  { id: 44, mood: 'overjoyed', emoji: '😁' },
  { id: 45, mood: 'melancholy', emoji: '🌧️' },
  { id: 46, mood: 'confident', emoji: '😎' },
  { id: 47, mood: 'panicked', emoji: '😨' },
  { id: 48, mood: 'touched', emoji: '🥹' },
  { id: 49, mood: 'serene', emoji: '🌸' },
  { id: 50, mood: 'rejected', emoji: '🙁' }
] ... response should be formatted as an object with summary as the first key value pair, and mood and corresponding number as the second. Here is an example: { summary: 'This is an example of what was written.', mood: 2 }. return as strict JSON.
`,
          },
          {
            role: 'user',
            content: content,
          },
        ],
temperature: 0.7,
      });

      const raw = response.choices[0].message.content; 
      if (!raw) {
        return res.status(500).json({error: 'OpenaI response empty'}); 
      }
      const parsed = JSON.parse(raw); 
      res.json(parsed); 
    } catch (err) {
        console.error('Open AI error in summarize:', err); 
        res.status(500).json({error: 'Failed to summarize journal entry'})
    }
}); 

export default router;