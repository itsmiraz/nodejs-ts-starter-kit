import mongoose from 'mongoose';
import app from './app';
import { config } from './config';

async function bootstrap() {
  try {
    await mongoose.connect(config.mongoUrl);
    // eslint-disable-next-line no-console
    console.log('✅ Database connected');

    app.listen(config.port, () => {
      // eslint-disable-next-line no-console
      console.log(`🚀 Server listening on port ${config.port}`);
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('❌ Failed to connect database', error);
    process.exit(1);
  }
}

bootstrap();
