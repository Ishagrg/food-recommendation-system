import jwt from 'jsonwebtoken';

// Checks the "Authorization: Bearer <token>" header and remembers who is asking.
export function requireLogin(req, res, next) {
  const [type, token] = (req.headers.authorization ?? '').split(' ');

  try {
    if (type !== 'Bearer') throw new Error('No token');
    req.userId = jwt.verify(token, process.env.JWT_SECRET).userId;
  } catch {
    return res.status(401).json({ message: 'Please log in again.' });
  }
  next();
}
