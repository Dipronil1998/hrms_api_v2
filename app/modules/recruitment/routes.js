const express = require('express');

module.exports = (_container) => {
  const router = express.Router();

  router.get('/', (req, res) => {
    const MODULE_NAME = `Auth`;
    res.status(200).json({ message: `Welcome to the ${MODULE_NAME} module` });
  });

  return router;
};
