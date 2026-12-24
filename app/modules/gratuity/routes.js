const express = require('express');
const authMiddleware = require('../../middleware/auth.middleware');
// const container = require('../../dependency-container');

module.exports = (container) => {
  const router = express.Router();
  const gratuityController = container.resolve('gratuityController');

  router.use(authMiddleware);
  router.post('/', (req, res, next) => gratuityController.createGratuity(req, res, next));
  router.get('/', (req, res, next) => gratuityController.getGratuity(req, res, next));

  return router;
};
