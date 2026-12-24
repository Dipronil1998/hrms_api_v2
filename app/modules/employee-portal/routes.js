const express = require('express');
const authMiddleware = require('../../middleware/auth.middleware');
const { upload, handleMulterError} = require('../../helper/helper');

module.exports = (container) => {
  const router = express.Router();
  const employeePortalController = container.resolve('employeePortalController');

  router.get('/about', authMiddleware, (req, res, next) => employeePortalController.aboutMe(req, res, next));
  router.get('/job-description', authMiddleware, (req, res, next) => employeePortalController.jobDescription(req, res, next));
  router.get('/bank-details', authMiddleware, (req, res, next) => employeePortalController.bankDetails(req, res, next));
  router.get('/nominee-details', authMiddleware, (req, res, next) => employeePortalController.nomineeDetails(req, res, next));

  router.post('/update-profile', authMiddleware, (req, res, next) => employeePortalController.updateProfile(req, res, next));
  router.get('/holiday', authMiddleware, (req, res, next) => employeePortalController.holiday(req, res, next));

  router.post('/apply-leave', authMiddleware, (req, res, next) => employeePortalController.applyLeave(req, res, next));
  router.get('/apply-leave', authMiddleware, (req, res, next) => employeePortalController.getApplyLeave(req, res, next));
  router.get('/apply-leave/:id', authMiddleware, (req, res, next) => employeePortalController.getApplyLeaveById(req, res, next));
  router.get('/esi-and-epf-details', authMiddleware, (req, res, next) => employeePortalController.esiAndEpfDetails(req, res, next));
  router.get('/kyc', authMiddleware,  (req, res, next) => employeePortalController.getAllKyc(req, res, next));
  router.post('/kyc', authMiddleware, upload, handleMulterError, (req, res, next) => employeePortalController.createKyc(req, res, next) );
  router.get('/kyc/:kycId', authMiddleware, (req, res, next) => employeePortalController.getKyc(req, res, next) );
  router.put('/kyc/:kycId', authMiddleware, upload, handleMulterError, (req, res, next) => employeePortalController.updateKyc(req, res, next) );
  router.get('/loans', authMiddleware, (req, res, next) => employeePortalController.getAllLoans(req, res, next));

  return router;
};
