const express = require('express');
const authMiddleware = require('../../middleware/auth.middleware');

module.exports = (container) => {
  const router = express.Router();
  const holidayController = container.resolve('holidayController');

  router.post('/', authMiddleware, (req, res, next) => holidayController.createHoliday(req, res, next));
  router.get('/master' , (req, res, next) => holidayController.getAllHoliday(req, res, next));
  router.get('/', authMiddleware, (req, res, next) => holidayController.getAllHoliday(req, res, next));
  router.get('/:holidayId', authMiddleware, (req, res, next) => holidayController.getOneHoliday(req, res, next));
  router.delete('/:holidayId', authMiddleware, (req, res, next) =>
    holidayController.deleteOneHoliday(req, res, next)
  );
  router.put('/:holidayId', authMiddleware, (req, res, next) => holidayController.updateHoliday(req, res, next));

  return router;
};
