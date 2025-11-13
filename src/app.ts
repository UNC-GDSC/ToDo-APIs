import express, { Application } from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';
import compression from 'compression';
import { envConfig } from './config/env.config';
import { swaggerSpec } from './config/swagger.config';
import { requestLogger } from './middleware/logger.middleware';
import { errorHandler, notFoundHandler } from './middleware/error.middleware';
import { requestId } from './middleware/requestId.middleware';
import { rateLimiter } from './middleware/rateLimit.middleware';
import routes from './routes';
import { logger } from './utils/logger';

export const createApp = (): Application => {
  const app = express();

  // Security middleware
  app.use(helmet());

  // CORS middleware
  app.use(cors());

  // Compression middleware
  app.use(compression());

  // Request ID middleware
  app.use(requestId);

  // Body parser middleware
  app.use(bodyParser.json());
  app.use(bodyParser.urlencoded({ extended: true }));

  // Request logging middleware
  app.use(requestLogger);

  // Rate limiting
  app.use(rateLimiter);

  // Swagger documentation
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    explorer: true,
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'Todo API Documentation',
  }));

  // API routes
  app.use(envConfig.API_PREFIX, routes);

  // 404 handler
  app.use(notFoundHandler);

  // Error handling middleware (must be last)
  app.use(errorHandler);

  logger.info('Application initialized', {
    environment: envConfig.NODE_ENV,
    apiPrefix: envConfig.API_PREFIX,
  });

  return app;
};
