const express = require('express');
const authMiddleware = require('../../middleware/auth.middleware');

module.exports = (container) => {
  const router = express.Router();
  const designationController = container.resolve('designationController');

  router.post('/', authMiddleware, (req, res, next) => designationController.createDesignation(req, res, next));
  router.get('/', authMiddleware, (req, res, next) => designationController.getAllDesignation(req, res, next));
  router.get('/:designationId', authMiddleware, (req, res, next) =>
    designationController.getOneDesignation(req, res, next)
  );
  router.delete('/:designationId', authMiddleware, (req, res, next) =>
    designationController.deleteOneDesignation(req, res, next)
  );
  router.put('/:designationId', authMiddleware, (req, res, next) =>
    designationController.updateDesignation(req, res, next)
  );

  return router;
};
