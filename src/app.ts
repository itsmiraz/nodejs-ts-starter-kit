import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import httpStatus from 'http-status';
import routes from './routes';
import globalErrorHandler from './errors/globalErrorHandler';
import notFoundHandler from './middlewares/notFound';

const app: Application = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (_req: Request, res: Response) => {
  res.status(httpStatus.OK).json({
    success: true,
    message: 'Server is healthy',
  });
});

// API routes
app.use('/api/v1', routes);

// Global error handler
app.use(globalErrorHandler);

// Not found handler
app.use(notFoundHandler);

export default app;
