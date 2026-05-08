import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import { errorHandler } from './middlewares/error.middleware';

// Routes
import authRoutes from './features/auth/auth.routes';
import projectRoutes from './features/projects/projects.routes';
import taskRoutes from './features/tasks/tasks.routes';
import userRoutes from './features/users/users.routes';

const app = express();

// Middleware
app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/users', userRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Flowbit API is running' });
});

// Error handler
app.use(errorHandler);

export default app;
