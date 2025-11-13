import { Router, Request, Response } from 'express';
import todoRoutes from './todo.routes';

const router = Router();

// Health check endpoint
router.get('/health', (req: Request, res: Response) => {
  res.json({
    success: true,
    message: 'Todo API is running',
    timestamp: new Date().toISOString(),
  });
});

// API routes
router.use('/todos', todoRoutes);

export default router;
