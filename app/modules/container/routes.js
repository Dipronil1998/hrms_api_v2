const express = require('express');
// const container = require('../../dependency-container');

module.exports = (container) => {
  const router = express.Router();
  const containerController = container.resolve('containerController');

  router.get('/', (req, res, next) => containerController.getContainer(req, res, next));

  return router;
};
