const express = require('express');
const authMiddleware = require('../../middleware/auth.middleware');

module.exports = (container) => {
  const router = express.Router();
  const ptaxController = container.resolve('ptaxController');

  router.post('/create', authMiddleware, (req, res, next) =>
    ptaxController.createPtax(req, res, next)
  );
  router.get('/', authMiddleware, (req, res, next) => ptaxController.listPtax(req, res, next));
  router.get('/:id', authMiddleware, (req, res, next) =>
    ptaxController.getPtaxById(req, res, next)
  );
  router.post('/modify-ptax/:id', authMiddleware, (req, res, next) =>
    ptaxController.updatePtaxById(req, res, next)
  );

  router.post('/labour-welfare-fund/create',(req,res,next)=>ptaxController.createLWF(req,res,next))
  router.post('/labour-welfare-fund/update/:id',(req,res,next)=>ptaxController.updateLWF(req,res,next))

  return router;
};
