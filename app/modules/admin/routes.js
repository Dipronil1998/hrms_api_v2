const express = require('express');
const authMiddleware = require('../../middleware/auth.middleware');


module.exports = (container) => {
    const router = express.Router();
    const adminController = container.resolve('adminController');
    const leaveTypeController = container.resolve('leaveTypeController');
    const allowanceController = container.resolve('allowanceController');
    const organizationController = container.resolve('organizationController');
    router.use(authMiddleware);
    
    router.post('/allowance', (req, res, next) =>
        adminController.createAllowances(req, res, next)
    );
    router.get('/allowance', (req, res, next) =>
        adminController.findAllowanceMasters(req, res, next)
    );
    router.get('/allowance/:id', (req, res, next) =>
        adminController.findOneAllowanceMasters(req, res, next)
    );
    router.put('/allowance/:id', (req, res, next) =>
        adminController.updateAllowances(req, res, next)
    );



    router.post('/holiday', (req, res, next) =>
        adminController.createHoliday(req, res, next)
    );
    router.get('/holiday',
        (req, res, next) => adminController.getAllHoliday(req, res, next)
    );
    router.get('/holiday/:id',
        (req, res, next) => adminController.getOneHoliday(req, res, next)
    );
    router.put('/holiday/:id', (req, res, next) =>
        adminController.updateHoliday(req, res, next)
    );
 

    router.post('/p-tax', (req, res, next) =>
        adminController.createPtax(req, res, next)
    );
    router.get('/p-tax', (req, res, next) => adminController.listPtax(req, res, next));
    router.get('/p-tax/:id', (req, res, next) =>
        adminController.getPtaxById(req, res, next)
    );
    router.post('/modify-ptax/:id', (req, res, next) =>
        adminController.updatePtaxById(req, res, next)
    );

    router.post('/labour-welfare-fund/create',
        (req,res,next)=>adminController.createLWF(req,res,next)
    );
    router.post('/labour-welfare-fund/update/:id',(req,res,next)=>adminController.updateLWF(req,res,next))
    router.get('/labour-welfare-fund',(req,res,next)=>adminController.getLWF(req,res,next))
    router.get('/labour-welfare-fund/:id',
        (req,res,next)=>adminController.getOneLWF(req,res,next)
    );


    router.post('/esi', (req, res, next) =>
        adminController.createESI(req, res, next)
    );
    router.get('/esi', (req, res, next) =>
        adminController.getESI(req, res, next)
    );
    router.get('/esi/:id', (req, res, next) =>
        adminController.getOneESI(req, res, next)
    );
    router.put('/esi/:id', (req, res, next) =>
        adminController.updateESI(req, res, next)
    );

    router.post('/leave-type/create', (req, res, next) => leaveTypeController.createLeaveType(req, res, next));
    router.get("/leave-type/:id", (req, res, next) => leaveTypeController.getLeaveTypeById(req, res, next));
    router.get("/leave-type/", (req, res, next) => leaveTypeController.getLeaveType(req, res, next));
    router.post("/leave-type/modify/:id", (req, res, next) => leaveTypeController.updateLeaveTypeById(req, res, next));

  // start admin oganization details at admin
  router.get('/organization-basic-information/:orgId', authMiddleware, (req, res, next) =>
    organizationController.getOrganizationBasicInformationByAdmin(req, res, next)
  );
  
  router.get('/get-organization-benefit/:org_id', authMiddleware, (req, res, next) =>
    organizationController.getOrganizationBenefitByAdmin(req, res, next)
  );

  router.get('/get-ownership/:org_id', authMiddleware, (req, res, next) =>
    organizationController.getOwnershipInformationByAdmin(req, res, next)
  );

  router.get('/org-allowance/:org_id', authMiddleware, (req, res, next) =>
    allowanceController.findAllowancesByAdmin(req, res, next)
  );
    
    return router;
};
