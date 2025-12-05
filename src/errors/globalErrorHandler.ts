import { Request, Response, NextFunction } from 'express';
import httpStatus from 'http-status';
import { AppError } from './AppError';

const globalErrorHandler = (
  err: Error,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction,
) => {
  let statusCode = httpStatus.INTERNAL_SERVER_ERROR;
  let message = 'Something went wrong';

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  }

  if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line no-console
    console.error('🌋 GlobalErrorHandler ~', err);
  }

  res.status(statusCode).json({
    success: false,
    message,
    error: err instanceof AppError ? undefined : err.message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};

export default globalErrorHandler;
