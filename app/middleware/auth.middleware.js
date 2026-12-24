const jwt = require('jsonwebtoken');
const config = require('../infrastructure/services/config.service');

const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }

  try {
    jwt.verify(token,  config.get('JWT_TOKEN_SECRET'), (err, decode) => {
      if (err) {
        if (err.name === 'TokenExpiredError') {
          return res.status(401).json({ error: 'Token expired' });
        } else {
          return res.status(401).json({ error: err.message });
        }
      } else {
        req.user = decode
        next();
      }
    })
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

module.exports = authMiddleware;
