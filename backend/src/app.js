import express from 'express';
import cors from 'cors';

export const app = express();

// Only our own frontend may call this API from a browser.
app.use(cors({ origin: process.env.FRONTEND_URL }));

// Read JSON request bodies.
app.use(express.json());

// Open /api/health in a browser to check that the backend is running.
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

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
