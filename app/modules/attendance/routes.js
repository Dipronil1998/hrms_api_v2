const express = require('express');
const authMiddleware = require('../../middleware/auth.middleware');
const { handleMulterError, attendanceCSV } = require('../../helper/helper');

module.exports = (container) => {
  const router = express.Router();
  const attendanceController = container.resolve('attendanceController');

  router.use(authMiddleware);

  router.get('/', (req, res) => {
    const MODULE_NAME = `Auth`;
    res.status(200).json({ message: `Welcome to the ${MODULE_NAME} module` });
  });

  router.get('/export-attendance', (req, res, next) => attendanceController.exportAttendance(req, res, next) )
  router.post('/import-attendance', attendanceCSV.single('file') , handleMulterError,(req, res, next) => attendanceController.importAttendance(req, res, next) )
  router.get('/attendance-summery', (req, res, next) => attendanceController.attendanceSummery(req, res, next) );
  router.post('/approve-attendance', (req, res, next) => attendanceController.createApproveAttendance(req, res, next));
  router.get('/approve-attendance', (req, res, next) => attendanceController.getApproveAttendance(req, res, next));
  router.get('/manual-attendance', (req, res, next) => attendanceController.manualAttendance(req, res, next));
  router.get('/delete-approve-attendance', (req, res, next) => attendanceController.deleteApproveAttendance(req, res, next));
  return router;
};
