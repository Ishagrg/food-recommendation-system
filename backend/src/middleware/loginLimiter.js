import { rateLimit } from 'express-rate-limit';

// Slows down password guessing: 10 failed tries per 15 minutes from one address.
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  message: { message: 'Too many tries. Please wait 15 minutes and try again.' },
});
