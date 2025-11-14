import { config } from 'dotenv';

// Load environment variables from .env file
config();

interface EnvConfig {
  NODE_ENV: string;
  PORT: number;
  API_PREFIX: string;
}

const getEnvConfig = (): EnvConfig => {
  return {
    NODE_ENV: process.env.NODE_ENV || 'development',
    PORT: parseInt(process.env.PORT || '3000', 10),
    API_PREFIX: process.env.API_PREFIX || '/api',
  };
};

export const envConfig = getEnvConfig();

export const validateEnv = (): void => {
  const { PORT } = envConfig;

  if (isNaN(PORT) || PORT < 1 || PORT > 65535) {
    throw new Error('Invalid PORT number. Must be between 1 and 65535');
  }
};
