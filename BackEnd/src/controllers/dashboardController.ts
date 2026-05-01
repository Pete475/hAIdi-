import { Request, Response, NextFunction } from 'express';
import pool from '../config/connect';

// GET last 7 journal summaries
export const getSummaries = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await pool.query(
        //select last 7 summaries, exlude draft entries
        'SELECT summary, date FROM journal ORDER BY date DESC LIMIT 7'
      );
      res.status(200).json(result.rows);
    } catch (err) {
      next(err);
      res.status(500).json({ error: 'Failed to fetch summaries' });
    }
  };

  // GET last 7 moods
  export const getMoods = async (_req: Request, res: Response) => {
    try {
      const result = await pool.query(
        'SELECT mood, date FROM journal ORDER BY date DESC LIMIT 7'
      );
  
      const moods = result.rows.map((row) => row.mood);
      console.log('Mood rows from DB', result.rows); 
      res.status(200).json({ moods });
    } catch (err) {
      console.error('Failed to fetch moods:', err);
      res.status(500).json({ err: 'Failed to retrieve moods' });
    }
  };
  
