import { Request, Response, NextFunction } from 'express';
import pool from '../config/connect';

//CREATE journal entry
export const createEntry = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  //need to confirm columns names are matched to frontend values DONE
  const { user_id, content, summary, mood, date } = req.body;

  console.log('✏️ Incoming journal entry:', req.body);

  try {
    const result = await pool.query(
      //need to confirm columns names are matched to frontend values DONE
      'INSERT INTO journal (user_id, content, summary, mood, date) VALUES ($1, $2, $3, $4, $5) RETURNING *',
      [user_id, content, summary, mood, date]
    );
    res.status(201).json(result.rows[0]);
    //need to use err param
  } catch (err) {
    next(err);
    // res.status(500).json({ error: 'Could not create entry' });
  }
};

// READ all journal entries
//add functionality to select summaries and order them by date?
//_req is a TS indicator that this param is being declared but intentionally not used
export const getEntries = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await pool.query(
      //find out how to replace created_at with date; may not need to select all
      'SELECT * FROM journal ORDER BY created_at DESC'
    );
    res.status(200).json(result.rows);
  } catch (err) {
    next(err);
    res.status(500).json({ error: 'Could not retrieve entries' });
  }
};

//DON'T THINK WE'LL NEED UPDATE OR DELETE OPS; add update and delete ops if time allows
