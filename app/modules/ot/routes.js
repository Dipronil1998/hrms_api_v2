const express = require('express');
const authMiddleware = require('../../middleware/auth.middleware');
const { handleMulterError, otCSV } = require('../../helper/helper');

module.exports = (container) => {
  const router = express.Router();
  const otController = container.resolve('otController');

  router.use(authMiddleware);

  router.get('/export-ot', (req, res, next) => otController.exportOt(req, res, next));
  router.post('/import-ot', otCSV.single('file') , handleMulterError,(req, res, next) => otController.importOt(req, res, next) );
  router.post('/approve-ot', (req, res, next) => otController.createApproveOt(req, res, next));
  router.get('/delete-ot', (req, res, next) => otController.deleteOt(req, res, next));
  router.get('/', (req, res, next) => otController.findOts(req, res, next));

  return router;
};
