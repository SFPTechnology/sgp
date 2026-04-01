import { Request, Response, NextFunction } from 'express';

export interface AppError extends Error {
  status?: number;
  code?: string;
}

export const errorHandler = (
  error: AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error('Error:', error);

  const status = error.status || 500;
  const code = error.code || 'INTERNAL_SERVER_ERROR';

  res.status(status).json({
    error: error.message || 'Internal server error',
    code
  });
};
