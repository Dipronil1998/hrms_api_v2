const awilix = require('awilix');

const UserRepository = require('./modules/common/repositories/user.repository');
const EmployeeRepository = require('./modules/employee/repositories/employee.repository');
const EmailService = require('./infrastructure/services/email.service');
const EmployeeService = require('./modules/employee/application/services/employee.service');
const EmployeeController = require('./modules/employee/controllers/employee.controller');
const GlobalDatabase = require('./infrastructure/database/db');
const AuthService = require('./modules/auth/application/services/auth.service');
const AuthController = require('./modules/auth/controllers/auth.controller');
const AuthRepository = require('./modules/auth/repositories/auth.repository');
const OrganizationRepository = require('./modules/common/repositories/organization.repository');
const OrganizationService = require('./modules/organization/application/services/organization.service');
const OrganizationController = require('./modules/organization/controllers/organization.controller');
const DesignationController = require('./modules/designation/controllers/designation.controller');
const DesignationRepository = require('./modules/designation/repositories/designation.repository');
const DesignationService = require('./modules/designation/application/services/designation.service');

const DepartmentController = require('./modules/department/controllers/department.controller');
const DepartmentService = require('./modules/department/application/services/department.service');
const DepartmentRepository = require('./modules/department/repositories/department.repository');

const HolidayController = require('./modules/holiday/controllers/holiday.controller');
const HolidayService = require('./modules/holiday/application/services/holiday.service');
const HolidayRepository = require('./modules/holiday/repositories/holiday.repository');

const AllowanceController = require('./modules/allowance/controllers/allowance.controller');
const AllowanceService = require('./modules/allowance/application/services/allowance.service');
const AllowanceRepository = require('./modules/allowance/repositories/allowance.repository');

const StateController = require('./modules/common/controllers/state.controller');
const StateService = require('./modules/common/application/services/state.service');
const StateRepository = require('./modules/common/repositories/state.repository');

const EpfMasterController = require('./modules/epfmaster/controllers/epfmaster.controller');
const EpfMasterRepository = require('./modules/epfmaster/repositories/epf-master.repository');
const EpfMasterService = require('./modules/epfmaster/application/services/epf-master-service');
const GratuityController = require('./modules/gratuity/controllers/gratuity.controller');
const GratuityService = require('./modules/gratuity/application/services/gratuity.service');
const GratuityRepository = require('./modules/gratuity/repositories/gratuity.repository');

const ContainerController = require('./modules/container/controllers/container.controller');
const OrganizationStatutoryController = require('./modules/organization-statutory/controllers/organizationStatutory.controller');
const OrganizationStatutoryService = require('./modules/organization-statutory/application/services/organization-statutory.services');
const OrganizationStatutoryRepository = require('./modules/common/repositories/organizationStatutory.repository');

const PtaxController = require('./modules/ptax/controllers/ptax.controller');
const PtaxService = require('./modules/ptax/application/services/ptax.service');
const PtaxRepository = require('./modules/ptax/repositories/ptax.repository');

const AdminController = require('./modules/admin/controllers/admin.controller');
const AdminRepository = require('./modules/admin/repositories/admin.repository');
const AdminService = require('./modules/admin/application/services/admin.service');

const LeaveTypeController = require("./modules/admin/controllers/leaveType.controller");
const LeaveTypeRepository = require("./modules/admin/repositories/leaveType.repository");
const LeaveTypeService = require("./modules/admin/application/services/leaveType.service");
const LoanController = require('./modules/loan/controllers/loan.controller');
const LoanRepository = require('./modules/loan/repositories/loan.repository');
const LoanService = require('./modules/loan/application/services/loan.service');

const EmployeePortalController = require('./modules/employee-portal/controllers/employee-portal.controller');
const EmployeePortalService = require('./modules/employee-portal/application/services/employee-portal.service');
const EmployeePortalRepository = require('./modules/employee-portal/repositories/employee-portal.repository');

const AttendanceController = require('./modules/attendance/controllers/attendance.controller');
const AttendanceService = require('./modules/attendance/application/services/attendance.services');
const AttendanceRepository = require('./modules/attendance/repositories/attendance.repository');

const SalaryController = require('./modules/salary/controllers/salary.controller');
const SalaryService = require('./modules/salary/application/services/salary.service');
const SalaryRepository = require('./modules/salary/repositories/salary.repository');

const ReportController = require('./modules/report/controller/report.controller');
const ReportService = require('./modules/report/application/services/report.service');
const ReportRepository = require('./modules/report/repositories/report.repository');

const OtController = require('./modules/ot/controllers/ot.controller');
const OtService = require('./modules/ot/application/services/ot.service');
const OtRepository = require('./modules/ot/repositories/ot.repository');

const container = awilix.createContainer({
  injectionMode: awilix.InjectionMode.PROXY,
});

container.register({
  databasePg: awilix.asFunction(() => new GlobalDatabase(false)).singleton(),
  prisma: awilix.asValue(require('./infrastructure/prisma/prisma')),
  userRepository: awilix.asClass(UserRepository).singleton(),
  emailService: awilix.asClass(EmailService).singleton(),
  employeeRepository: awilix.asClass(EmployeeRepository).singleton(),
  employeeService: awilix.asClass(EmployeeService).singleton(),
  employeeController: awilix.asClass(EmployeeController).singleton(),
  authRepository: awilix.asClass(AuthRepository).singleton(),
  authService: awilix.asClass(AuthService).singleton(),
  authController: awilix.asClass(AuthController).singleton(),
  organizationRepository: awilix.asClass(OrganizationRepository).singleton(),
  organizationService: awilix.asClass(OrganizationService).singleton(),
  organizationController: awilix.asClass(OrganizationController).singleton(),
  designationRepository: awilix.asClass(DesignationRepository).singleton(),
  designationService: awilix.asClass(DesignationService).singleton(),
  designationController: awilix.asClass(DesignationController).singleton(),

  departmentController: awilix.asClass(DepartmentController).singleton(),
  departmentService: awilix.asClass(DepartmentService).singleton(),
  departmentRepository: awilix.asClass(DepartmentRepository).singleton(),

  holidayController: awilix.asClass(HolidayController).singleton(),
  holidayService: awilix.asClass(HolidayService).singleton(),
  holidayRepository: awilix.asClass(HolidayRepository).singleton(),

  allowanceController: awilix.asClass(AllowanceController).singleton(),
  allowanceService: awilix.asClass(AllowanceService).singleton(),
  allowanceRepository: awilix.asClass(AllowanceRepository).singleton(),

  stateController: awilix.asClass(StateController).singleton(),
  stateService: awilix.asClass(StateService).singleton(),
  stateRepository: awilix.asClass(StateRepository).singleton(),

  epfMasterController: awilix.asClass(EpfMasterController).singleton(),
  epfMasterService: awilix.asClass(EpfMasterService).singleton(),
  epfMasterRepository: awilix.asClass(EpfMasterRepository).singleton(),

  organizationStatutoryController: awilix.asClass(OrganizationStatutoryController).singleton(),
  organizationStatutoryService: awilix.asClass(OrganizationStatutoryService).singleton(),
  organizationStatutoryRepository: awilix.asClass(OrganizationStatutoryRepository).singleton(),

  gratuityController: awilix.asClass(GratuityController).singleton(),
  gratuityService: awilix.asClass(GratuityService).singleton(),
  gratuityRepository: awilix.asClass(GratuityRepository).singleton(),

  containerController: awilix.asClass(ContainerController).singleton(),
  OrganizationRepository: awilix.asClass(StateRepository).singleton(),

  ptaxController: awilix.asClass(PtaxController).singleton(),
  ptaxService: awilix.asClass(PtaxService).singleton(),
  ptaxRepository: awilix.asClass(PtaxRepository).singleton(),

  adminController: awilix.asClass(AdminController).singleton(),
  adminRepository: awilix.asClass(AdminRepository).singleton(),
  adminService: awilix.asClass(AdminService).singleton(),

  leaveTypeController: awilix.asClass(LeaveTypeController).singleton(),
  leaveTypeRepository: awilix.asClass(LeaveTypeRepository).singleton(),
  leaveTypeService: awilix.asClass(LeaveTypeService).singleton(),

  loanController: awilix.asClass(LoanController).singleton(),
  loanRepository: awilix.asClass(LoanRepository).singleton(),
  loanService: awilix.asClass(LoanService).singleton(),

  employeePortalController: awilix.asClass(EmployeePortalController).singleton(),
  employeePortalService: awilix.asClass(EmployeePortalService).singleton(),
  employeePortalRepository: awilix.asClass(EmployeePortalRepository).singleton(),

  attendanceController: awilix.asClass(AttendanceController).singleton(),
  attendanceService: awilix.asClass(AttendanceService).singleton(),
  attendanceRepository: awilix.asClass(AttendanceRepository).singleton(),

  salaryController: awilix.asClass(SalaryController).singleton(),
  salaryService: awilix.asClass(SalaryService).singleton(),
  salaryRepository: awilix.asClass(SalaryRepository).singleton(),

  reportController: awilix.asClass(ReportController).singleton(),
  reportService: awilix.asClass(ReportService).singleton(),
  reportRepository: awilix.asClass(ReportRepository).singleton(),

  otController: awilix.asClass(OtController).singleton(),
  otService: awilix.asClass(OtService).singleton(),
  otRepository: awilix.asClass(OtRepository).singleton(),

});

module.exports = container;
