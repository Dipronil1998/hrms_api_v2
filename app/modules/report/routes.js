const express = require('express');
const authMiddleware = require('../../middleware/auth.middleware');

module.exports = (container) => {
    const router = express.Router();
    const reportController = container.resolve('reportController');
    router.use(authMiddleware);


    router.get('/salary', (req, res, next) => reportController.salaryReport(req, res, next))
    router.get('/payslip/:empId', (req, res, next) => reportController.payslipReport(req, res, next))
    router.get('/attendance', (req, res, next) => reportController.attendanceReport(req, res, next))
    router.get('/epf', (req, res, next) => reportController.epfReport(req, res, next))
    router.get('/esi', (req, res, next) => reportController.esiReport(req, res, next))
  return router;
};