import app from './app';
import { env } from './config/env';

const start = async () => {
  try {
    app.listen(env.PORT, () => {
      console.log(`🚀 Flowbit API running on http://localhost:${env.PORT}`);
      console.log(`📋 Environment: ${env.NODE_ENV}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

start();
