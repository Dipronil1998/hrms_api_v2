const basicAuth = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    res.setHeader('WWW-Authenticate', 'Basic');
    return res.status(401).json({ message: 'Authentication required.' });
  }

  const auth = Buffer.from(authHeader.split(' ')[1], 'base64').toString().split(':');
  const user = auth[0];
  const pass = auth[1];

  if (user === 'admin' && pass === 'password') {
    next();
  } else {
    res.setHeader('WWW-Authenticate', 'Basic');
    res.status(401).json({ message: 'Authentication required.' });
  }
};

module.exports = basicAuth;
