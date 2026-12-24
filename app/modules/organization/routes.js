const express = require('express');
const authMiddleware = require('../../middleware/auth.middleware');
const { orgLogo } = require('../../helper/helper');
const adminPermissionMiddleware = require('../../middleware/admin-permission.middleware');

module.exports = (container) => {
  const router = express.Router();
  const organizationController = container.resolve('organizationController');

  router.post(
    '/create-basic-information',
    authMiddleware,
    orgLogo.single('logo'),
    (req, res, next) => organizationController.createOrganizationBasicInformation(req, res, next)
  );
  router.get('/organization-basic-information', authMiddleware, (req, res, next) =>
    organizationController.getOrganizationBasicInformation(req, res, next)
  );

  router.post('/create-org-branch', authMiddleware, (req, res, next) =>
    organizationController.createOrganizationBranch(req, res, next)
  );
  router.get('/org-branch/', authMiddleware, (req, res, next) =>
    organizationController.getOrganizationBranch(req, res, next)
  );
  router.get('/org-branch/:id', authMiddleware, (req, res, next) =>
    organizationController.getOrganizationBranchById(req, res, next)
  );
  router.post('/modify-org-branch/:id', authMiddleware, (req, res, next) =>
    organizationController.updateOrganizationBranchById(req, res, next)
  );

  router.post('/create-ownership', authMiddleware, (req, res, next) =>
    organizationController.createOwnershipInformation(req, res, next)
  );

  router.get('/get-ownership', authMiddleware, (req, res, next) =>
    organizationController.getOwnershipInformation(req, res, next)
  );

  router.get('/get-ownership/:id', authMiddleware, (req, res, next) =>
    organizationController.getOwnershipInformationById(req, res, next)
  );

  router.post('/modify-ownership/:id', authMiddleware, (req, res, next) =>
    organizationController.updateOwnershipInformationById(req, res, next)
  );

  router.post('/create-organization-benefit', authMiddleware, (req, res, next) =>
    organizationController.createOrganizationBenefit(req, res, next)
  );

  router.get('/get-organization-benefit', authMiddleware, (req, res, next) =>
    organizationController.getOrganizationBenefit(req, res, next)
  );

  router.post('/org-ptax', authMiddleware, (req, res, next) =>
    organizationController.createAndUpdateOrganizationPtax(req, res, next)
  );
  router.get('/org-ptax', authMiddleware, (req, res, next) =>
    organizationController.getOrganizationPtax(req, res, next)
  );

  router.post('/create-org-bank', authMiddleware, (req, res, next) =>
    organizationController.createOrganizationBank(req, res, next)
  );

  router.get('/org-bank', authMiddleware, (req, res, next) =>
    organizationController.getOrganizationBank(req, res, next)
  );

  router.get('/org-bank/:id', authMiddleware, (req, res, next) =>
    organizationController.getOrganizationBankById(req, res, next)
  );

  router.post('/modify-org-bank/:id', authMiddleware, (req, res, next) =>
    organizationController.updateOrganizationBankById(req, res, next)
  );

  router.get('/', authMiddleware, (req, res, next) =>
    organizationController.getOrganizationsList(req, res, next)
  );

  router.put('/admin/status/:org_id', authMiddleware, adminPermissionMiddleware, (req, res, next) =>
    organizationController.statusUpdate(req, res, next)
  );

  router.post('/admin/createOrganization', authMiddleware, orgLogo.single('logo'), (req, res, next) =>
    organizationController.createOrganizationAdmin(req, res, next)
  );

  // Leave Policy

  router.post("/create-leave-policy", authMiddleware, (req, res, next) => organizationController.createLeavePolicy(req, res, next));
  router.get("/leave-policy", authMiddleware, (req, res, next) => organizationController.getLeavePolicy(req, res, next));
  router.get("/leave-policy/:id", authMiddleware, (req, res, next) => organizationController.getLeavePolicyById(req, res, next));
  router.post("/modify-leave-policy/:id", authMiddleware, (req, res, next) => organizationController.updateLeavePolicyById(req, res, next));
  router.post("/create-org-weekly-holiday", authMiddleware, (req, res, next) => organizationController.createOrgWeeklyHolidays(req, res, next));
  router.post("/update-org-weekly-holiday/update/:weekId", authMiddleware, (req, res, next) => organizationController.updateOrgWeeklyHolidays(req, res, next));
  router.get("/org-weekly-holiday/:id", authMiddleware, (req, res, next) => organizationController.getOrgWeeklyHolidayById(req, res, next));
  router.get("/org-weekly-holidays", authMiddleware, (req, res, next) => organizationController.getOrgWeeklyHoliday(req, res, next));
  router.delete("/delete-org-weekly-holiday/:id", authMiddleware, (req, res, next) => organizationController.deleteOrgWeeklyHolidayById(req, res, next));
  

  return router;
};
