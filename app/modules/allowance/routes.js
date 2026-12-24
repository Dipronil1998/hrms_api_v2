const express = require('express');
const authMiddleware = require('../../middleware/auth.middleware');

module.exports = (container) => {
  const router = express.Router();
  const allowanceController = container.resolve('allowanceController');

  router.post('/', authMiddleware, (req, res, next) =>
    allowanceController.createAllowances(req, res, next)
  );
  router.get('/', authMiddleware, (req, res, next) =>
    allowanceController.findAllowances(req, res, next)
  );
  router.get('/:allowanceId', authMiddleware, (req, res, next) =>
    allowanceController.getAllowances(req, res, next)
  );
  router.delete('/:allowanceId', authMiddleware, (req, res, next) =>
    allowanceController.deleteAllowances(req, res, next)
  );
  router.put('/:allowanceId', authMiddleware, (req, res, next) =>
    allowanceController.updateAllowances(req, res, next)
  );

  router.get('/admin/master', (req, res, next) =>
    allowanceController.findAllowanceMasters(req, res, next)
  );
  // allowance master

  return router;
};
