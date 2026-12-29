import express from 'express';
import cors from 'cors';
import { authRoutes } from './routes/auth.js';
import { dishRoutes } from './routes/dishes.js';
import { userRoutes } from './routes/users.js';

export const app = express();

// Render puts one proxy in front of the app. This gives the rate limiter the real visitor address.
app.set('trust proxy', 1);

// Only our own frontend may call this API from a browser.
app.use(cors({ origin: process.env.FRONTEND_URL }));

// Read JSON request bodies.
app.use(express.json());

// Open /api/health in a browser to check that the backend is running.
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/dishes', dishRoutes);

// No route matched.
app.use((req, res) => {
  res.status(404).json({ message: 'Not found.' });
});

// Every error thrown in a route ends up here.
app.use((error, req, res, next) => {
  if (error.status && error.status < 500) {
    return res.status(error.status).json({ message: error.message });
  }
  console.error(error);
  res.status(500).json({ message: 'Something went wrong. Please try again.' });
});
