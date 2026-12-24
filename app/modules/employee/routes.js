const express = require('express');
const { validateCreateEmployee } = require('./schemas/employee.schema');
const authMiddleware = require('../../middleware/auth.middleware');
const { orgLogo, employeeFamilyFile, employeeNomineeFile, handleMulterError, upload, excel } = require('../../helper/helper');

module.exports = (container) => {
  const router = express.Router();
  const employeeController = container.resolve('employeeController');
  router.use(authMiddleware);

  router.post('/', orgLogo.single('logo'), (req, res, next) => employeeController.createEmployee(req, res, next));
  router.get('/leave-info', (req, res, next) => employeeController.getLeaveInformation(req, res, next));
  router.get('/requested-leave', (req, res, next) => employeeController.getRequestedLeave(req, res, next));

  router.put('/:id', orgLogo.single('logo'), (req, res, next) => employeeController.updateEmployee(req, res, next));


  router.get(
    '/:empId',
    (req, res, next) => employeeController.getEmployeeByID(req, res, next)
  );
  router.get(
    '/',
    (req, res, next) => employeeController.getAllEmployee(req, res, next)
  );

  router.post('/nominee/:empId', employeeNomineeFile.single("employee_nominee_file"), handleMulterError, (req, res, next) => employeeController.createNominee(req, res, next));
  router.put('/nominee/:empId/update/:id', employeeNomineeFile.single("employee_nominee_file"), (req, res, next) => employeeController.updateNominee(req, res, next));

  router.post('/family/:empId', employeeFamilyFile.single('employee_family_file'), handleMulterError, (req, res, next) => employeeController.createFamily(req, res, next));
  router.put('/family/:empId/update/:id', employeeFamilyFile.single('employee_family_file'), handleMulterError, (req, res, next) => employeeController.updateFamily(req, res, next));


  router.post('/statutory/:empId', upload, handleMulterError, (req, res, next) => employeeController.createStatutory(req, res, next));
  router.put('/statutory/:empId/update/:id', upload, handleMulterError, (req, res, next) => employeeController.updateStatutory(req, res, next));



  router.post('/employee-benefit/:empId',
    (req, res, next) => employeeController.createEmployeeBenefits(req, res, next)
  );
  router.post('/employee-benefit/:empId/update/:id',
    (req, res, next) => employeeController.updateEmployeeBenefits(req, res, next)
  );

  router.get('/nominee/:empId', (req, res, next) => employeeController.getNominee(req, res, next));
  router.get('/family/:empId', (req, res, next) => employeeController.getFamily(req, res, next));


  router.get('/statutory/:empId', (req, res, next) => employeeController.getStatutory(req, res, next));

  router.post('/pay-kyc/:empId', upload, handleMulterError, (req, res, next) => employeeController.createPayAndKyc(req, res, next));
  router.post('/pay-kyc/:empId/update/:id', upload, handleMulterError, (req, res, next) => employeeController.updatePayAndKyc(req, res, next));
  router.get('/pay-kyc/:empId', (req, res, next) => employeeController.getPayAndKyc(req, res, next));

  router.delete('/nominee/:empId/delete/:id', (req, res, next) => employeeController.deleteNominee(req, res, next));
  router.delete('/family/:empId/delete/:id', (req, res, next) => employeeController.deleteFamily(req, res, next));

  router.get('/leave-info/:empId', (req, res, next) => employeeController.getLeaveInformationByEmpId(req, res, next));
  router.post('/apply-leave/:empId', (req, res, next) => employeeController.applyLeave(req, res, next));
  router.get('/requested-leave/:requestId', (req, res, next) => employeeController.getRequestedLeaveById(req, res, next));
  router.post('/approve/requested-leave/:requestId', (req, res, next) => employeeController.approvedRequestedLeaveById(req, res, next));

  router.post('/employee-exit-formality/:empId',
    (req, res, next) => employeeController.createEmployeeExitFormality(req, res, next)
  );
  router.post('/employee-exit-formality/:empId/update/:id',
    (req, res, next) => employeeController.updateEmployeeExitFormality(req, res, next)
  );
  router.get('/employee-exit-formality/:empId', (req, res, next) => employeeController.getExitFormalityByEmpId(req, res, next));


  router.post('/employee-import', excel.single('file'), handleMulterError, (req, res, next) => employeeController.importXl(req, res, next));
  router.post(
    '/employee-import-create',
    (req, res, next) => employeeController.importCreate(req, res, next)
  );
  router.get('/employee-benefit/:empId', (req, res, next) => employeeController.getEmployeeBenefits(req, res, next));
  router.get('/employee-benefit-allowance/:empId', (req, res, next) => employeeController.getEmployeeBenefitsAllowance(req, res, next));

  router.post("/create-employee-weekly-holiday/:empId", authMiddleware, (req, res, next) => employeeController.createEmployeeWeeklyHolidays(req, res, next));
  router.post("/update-employee-weekly-holiday/:empId/update/:weekId", authMiddleware, (req, res, next) => employeeController.updateEmployeeWeeklyHolidays(req, res, next));
  router.get("/employee-weekly-holiday/:empId/:weekId", authMiddleware, (req, res, next) => employeeController.getEmployeeWeeklyHolidayById(req, res, next));
  router.get("/employee-weekly-holidays/:empId", authMiddleware, (req, res, next) => employeeController.getEmployeeWeeklyHoliday(req, res, next));
  router.delete("/delete-employee-weekly-holiday/:empId/:weekId", authMiddleware, (req, res, next) => employeeController.deleteEmployeeWeeklyHolidayById(req, res, next));

  router.delete("/delete/kyc/:id", (req, res, next) => employeeController.deleteKyc(req, res, next));

  router.post('/salary/import',  excel.single('file'), handleMulterError , (req, res, next) => employeeController.salaryImportCSV(req, res, next));
  return router;
};
