import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { loginLimiter } from '../middleware/loginLimiter.js';
import { publicUser } from './users.js';

export const authRoutes = Router();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const asText = (value) => (typeof value === 'string' ? value.trim() : '');

function sendLogin(res, status, user) {
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.status(status).json({ token, user: publicUser(user) });
}

authRoutes.post('/register', loginLimiter, async (req, res) => {
  const name = asText(req.body?.name);
  const email = asText(req.body?.email).toLowerCase();
  const password = req.body?.password;

  if (!name || name.length > 60) {
    return res.status(400).json({ message: 'Enter your name (up to 60 characters).' });
  }
  if (!EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ message: 'Enter a valid email address.' });
  }
  // bcrypt only reads the first 72 bytes, so longer passwords are not allowed.
  if (typeof password !== 'string' || password.length < 8 || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ message: 'Use a password with 8 to 72 characters.' });
  }

  try {
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 12) });
    sendLogin(res, 201, user);
  } catch (error) {
    // 11000 is MongoDB's code for "this value already exists".
    if (error.code !== 11000) throw error;
    res.status(409).json({ message: 'This email already has an account. Log in instead.' });
  }
});

authRoutes.post('/login', loginLimiter, async (req, res) => {
  const email = asText(req.body?.email).toLowerCase();
  const password = req.body?.password;

  const user = await User.findOne({ email });
  const correct =
    user && typeof password === 'string' && (await bcrypt.compare(password, user.password));

  // The same message for both cases, so nobody can find out which emails exist here.
  if (!correct) {
    return res.status(401).json({ message: 'Email or password is wrong.' });
  }
  sendLogin(res, 200, user);
});
