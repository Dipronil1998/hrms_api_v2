const express = require('express');
const authMiddleware = require('../../middleware/auth.middleware');

module.exports = (container) => {
  const router = express.Router();
  const loanController = container.resolve('loanController');
  router.use(authMiddleware);

  router.post('/', (req, res, next) => loanController.createLoan(req, res, next));
  router.get('/', (req, res, next) => loanController.getAllLoan(req, res, next));
  router.get('/:id', (req, res, next) => loanController.getOneLoan(req, res, next));
  router.put('/:id', (req, res, next) => loanController.updateLoan(req, res, next));


  return router;
};

