import { Request, Response, NextFunction } from 'express';
import { MongoServerError } from 'mongodb';
import { ZodError } from 'zod';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err);

  // Handle MongoDB duplicate key error
  if (err instanceof MongoServerError && err.code === 11000) {
    return res.status(400).json({ error: 'Email already exists' });
  }

  // Handle Zod validation errors
  if (err instanceof ZodError) {
    return res.status(400).json({ error: err.errors });
  }

  res.status(500).json({ error: 'Internal server error' });
};