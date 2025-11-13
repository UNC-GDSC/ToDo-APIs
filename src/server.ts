import { createApp } from './app';
import { envConfig, validateEnv } from './config/env.config';
import { logger } from './utils/logger';

const startServer = async (): Promise<void> => {
  try {
    // Validate environment variables
    validateEnv();

    // Create Express app
    const app = createApp();

    // Start server
    const server = app.listen(envConfig.PORT, () => {
      logger.info(`Server started successfully`, {
        port: envConfig.PORT,
        environment: envConfig.NODE_ENV,
        url: `http://localhost:${envConfig.PORT}${envConfig.API_PREFIX}`,
      });
    });

    // Graceful shutdown
    const shutdown = (signal: string) => {
      logger.info(`${signal} received, shutting down gracefully`);
      server.close(() => {
        logger.info('Server closed');
        process.exit(0);
      });

      // Force close after 10 seconds
      setTimeout(() => {
        logger.error('Forcing shutdown after timeout');
        process.exit(1);
      }, 10000);
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));

  } catch (error) {
    logger.error('Failed to start server', error);
    process.exit(1);
  }
};

startServer();
