const express = require('express');
const authMiddleware = require('../../middleware/auth.middleware');

module.exports = (container) => {
  const router = express.Router();
  const organizationStatutoryController = container.resolve('organizationStatutoryController');

  router.use(authMiddleware);

  router.post('/esi', (req, res, next) =>
    organizationStatutoryController.createESI(req, res, next)
  );
  router.get('/esi', (req, res, next) => organizationStatutoryController.getESI(req, res, next));

  router.post('/organization-epf', (req, res, next) =>
    organizationStatutoryController.createEPF(req, res, next)
  );
  router.get('/organization-epf', (req, res, next) =>
    organizationStatutoryController.getEPF(req, res, next)
  );

  router.post('/complience', (req, res, next) =>
    organizationStatutoryController.createComplience(req, res, next)
  );
  router.get('/complience', (req, res, next) =>
    organizationStatutoryController.getComplience(req, res, next)
  );

  router.post('/organization-epf', (req, res, next) =>
    organizationStatutoryController.createEPF(req, res, next)
  );
  router.get('/organization-epf', (req, res, next) =>
    organizationStatutoryController.getEPF(req, res, next)
  );

  router.post('/labour-welfare-fund', (req, res, next) =>
    organizationStatutoryController.createLWF(req, res, next)
  );
  router.get('/labour-welfare-fund', (req, res, next) =>
    organizationStatutoryController.getLWF(req, res, next)
  );

  return router;
};
