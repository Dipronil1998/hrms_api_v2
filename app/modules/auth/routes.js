const express = require('express');
const authMiddleware = require('../../middleware/auth.middleware');

module.exports = (container) => {
  const router = express.Router();
  const authController = container.resolve('authController');

  router.post('/signup', (req, res, next) => authController.signUp(req, res, next));
  router.get('/', authMiddleware, (req, res, next) => authController.getProfile(req, res, next));
  router.get('/:id', authMiddleware, (req, res, next) =>
    authController.getUserByID(req, res, next)
  );
  router.post('/signin', (req, res, next) => authController.signIn(req, res, next));

  return router;
};
