import { Router } from 'express';
import { User } from '../models/User.js';
import { requireLogin } from '../middleware/requireLogin.js';

export const userRoutes = Router();

const TASTES = ['spicy', 'sweet', 'salty', 'sour'];

// Only these fields leave the server. The password hash never does.
export function publicUser(user) {
  return { name: user.name, tastes: user.tastes ?? null, vegetarian: user.vegetarian };
}

userRoutes.get('/me', requireLogin, async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user) return res.status(401).json({ message: 'Please log in again.' });
  res.json(publicUser(user));
});

userRoutes.put('/me/tastes', requireLogin, async (req, res) => {
  const { tastes, vegetarian } = req.body ?? {};

  const valid = TASTES.every(
    (taste) => Number.isInteger(tastes?.[taste]) && tastes[taste] >= 0 && tastes[taste] <= 5,
  );
  if (!valid || typeof vegetarian !== 'boolean') {
    return res.status(400).json({ message: 'Choose a number from 0 to 5 for each taste.' });
  }
  if (TASTES.every((taste) => tastes[taste] === 0)) {
    return res.status(400).json({ message: 'Turn up at least one taste.' });
  }

  const { spicy, sweet, salty, sour } = tastes;
  const user = await User.findByIdAndUpdate(
    req.userId,
    { tastes: { spicy, sweet, salty, sour }, vegetarian },
    { returnDocument: 'after' },
  );
  if (!user) return res.status(401).json({ message: 'Please log in again.' });
  res.json(publicUser(user));
});
