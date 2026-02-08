import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 3001,
  databaseUrl: process.env.DATABASE_URL || '',
  jwtSecret: process.env.JWT_SECRET || 'default-secret-change-in-production',
  nodeEnv: process.env.NODE_ENV || 'development',
};

// Validate required environment variables
if (!process.env.DATABASE_URL) {
  console.warn('⚠️  DATABASE_URL is not set. Please set it in .env file');
}

if (!process.env.JWT_SECRET || process.env.JWT_SECRET === 'default-secret-change-in-production') {
  console.warn('⚠️  JWT_SECRET is not set or using default. Please set a secure secret in .env file');
}

export default config;

