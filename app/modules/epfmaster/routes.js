const express = require('express');

module.exports = (container) => {
  const router = express.Router();
  const epfMasterController = container.resolve('epfMasterController');

  // router.post('/', (req, res, next) => holidayController.createHoliday(req, res, next));
  router.get('/', (req, res, next) => epfMasterController.getAllEpfMaster(req, res, next));
  // router.get('/:holidayId', (req, res, next) => holidayController.getOneHoliday(req, res, next));
  // router.delete('/:holidayId', (req, res, next) =>
  //   holidayController.deleteOneHoliday(req, res, next)
  // );
  // router.put('/:holidayId', (req, res, next) => holidayController.updateHoliday(req, res, next));

  return router;
};
