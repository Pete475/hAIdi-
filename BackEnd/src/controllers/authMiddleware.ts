import { Request, Response, NextFunction } from 'express';

export const verifyToken = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  // We check for the 'x-guest-pass' header
  const guestPass = req.headers['x-guest-pass'];

  if (guestPass === process.env.GUEST_PASS_KEY) {
    next(); // Pass accepted! Let them use the AI.
  } else {
    res.status(403).json({ message: 'Invalid Guest Pass. Credits protected!' });
  }
};
