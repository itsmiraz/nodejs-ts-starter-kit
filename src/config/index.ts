import dotenv from 'dotenv';

dotenv.config();

export const config = {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 5000,
  mongoUrl: process.env.DATABASE_URL || `mongodb://127.0.0.1:27017/feature_flag_backend_starter`,
};
