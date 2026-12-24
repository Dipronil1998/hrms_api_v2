const express = require('express');

module.exports = (container) => {
  const router = express.Router();
  const stateController = container.resolve('stateController');

  router.get('/', (req, res) => {
    const MODULE_NAME = `Auth`;
    res.status(200).json({ message: `Welcome to the ${MODULE_NAME} module` });
  });

  router.get('/state', (req, res, next) => stateController.getAllState(req, res, next));

  return router;
};
