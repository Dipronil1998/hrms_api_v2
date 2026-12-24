const CreateEmployeeUseCase = require('../strategies/create-employee.strategies');
const GetEmployeeUseCase = require('../strategies/get-employee.strategies');
const UpdateEmployeeUseCase = require('../strategies/update-employee.strategies');

const CreateNomineeUseCase = require('../strategies/create-nominee.strategies');
const CreateFamilyUseCase = require('../strategies/create-family.strategies');
const CreateBenefitUseCase = require('../strategies/create-benefit.strategies');
const UpdateFamilyUseCase = require('../strategies/update-family.strategies');
const UpdateNomineeUseCase = require('../strategies/update-nominee.strategies');

const CreateStatutoryUseCase = require('../strategies/create.statutory.strategies');
const UpdateStatutoryUseCase = require('../strategies/update-statutory.strategies');
const UpdateBenefitUseCase = require('../strategies/update-benefit.strategies');

const GetEmployeeNomineeUseCase = require('../strategies/get-nominee.strategies');
const GetEmployeeFamilyUseCase = require('../strategies/get-family.strategies');

const GetEmployeeStatutoryUseCase = require("../strategies/get-statutory.strategies");
const CreateEmployeePayUseCase = require("../strategies/create-pay.strategies");
const UpdateEmployeePayUseCase = require('../strategies/update-pay-strategies');
const GetEmployeePayUseCase = require('../strategies/get-pay.strategies');

const DeleteEmployeeNomineeUseCase = require('../strategies/delete-nominee.strategies');
const DeleteEmployeeFamilyUseCase = require('../strategies/delete-family.strategies');
const GetAllEmployeeUseCase = require('../strategies/get-all.employee.strategies');

const GetLeaveInformationUseCase = require('../strategies/get-employee-leave-information.strategies');
const GetLeaveInformationByEmpIdUseCase = require('../strategies/get-employee-leave-information-by-emp-id.strategies');
const ApplyLeaveUseCase = require('../strategies/create-employee-apply-leave-by-emp-id.strategies');
const GetRequestedLeaveUseCase = require('../strategies/get-employee-requested-leave.strategies');
const GetRequestedLeaveByIdUseCase = require('../strategies/get-employee-requested-leave-by-request-id.strategies');
const ApprovedRequestedLeaveByIdUseCase = require('../strategies/approved-employee-requested-leave-by-request-id.strategies');

const CreateEmployeeExitFormalityStrategies = require('../strategies/create-exit-formality.strategies');
const UpdateEmployeeExitFormalityStrategies = require('../strategies/update-exit-formality.strategies');
const ImportXlStrategies = require('../strategies/import-employee');
const GetEmployeeExitFormalityIdUseCase = require('../strategies/get-exit-formality.strategies');
const GetEmployeeBenefitsIdUseCase = require('../strategies/get-benefits.strategies');
const GetEmployeeBenefitsAllowanceIdUseCase = require('../strategies/get-benefits-allowance.strategies');
const ImportCreateEmployeeUseCase = require('../strategies/import-create.strategies');
const CreateEmployeeWeeklyHolidayUseCase = require('../strategies/create-employee-weekly-holiday.strategies');
const UpdateEmployeeWeeklyHolidayUseCase = require('../strategies/update-employee-weekly-holiday.strategies');
const GetAllEmployeeWeeklyHolidayUseCase = require('../strategies/get-employee-weekly-holiday.strategies');
const GetEmployeeWeeklyHolidayUseCase = require('../strategies/get-employee-weekly-holiday-by-id.strategies');
const DeleteAllEmployeeWeeklyHolidayUseCase = require('../strategies/delete-employee-weekly-holiday-by-id.strategies');
const DeleteKycUseCase = require('../strategies/delete-kyc.strategies');
const ImporSalaryCSVUseCase = require('../strategies/import-salary.strategies');

class EmployeeService {
  constructor({ employeeRepository, authRepository, organizationRepository, allowanceRepository }) {
    this.createEmployeeUseCase = new CreateEmployeeUseCase(employeeRepository, authRepository);
    this.getEmployeeUseCase = new GetEmployeeUseCase(employeeRepository);
    this.updateEmployeeUseCase = new UpdateEmployeeUseCase(employeeRepository);
    this.createNomineeUseCase = new CreateNomineeUseCase(employeeRepository);
    this.createFamilyUseCase = new CreateFamilyUseCase(employeeRepository);
    this.createBenefitUseCase = new CreateBenefitUseCase(employeeRepository);
    this.updateFamilyUseCase = new UpdateFamilyUseCase(employeeRepository);
    this.updateNomineeUseCase = new UpdateNomineeUseCase(employeeRepository);
    this.createStatutoryUseCase = new CreateStatutoryUseCase(employeeRepository);
    this.updateStatutoryUseCase = new UpdateStatutoryUseCase(employeeRepository);
    this.updateBenefitUseCase = new UpdateBenefitUseCase(employeeRepository);

    this.getEmployeeNomineeUseCase = new GetEmployeeNomineeUseCase(employeeRepository);
    this.getEmployeeFamilyUseCase = new GetEmployeeFamilyUseCase(employeeRepository);

    this.deleteEmployeeNomineeUseCase = new DeleteEmployeeNomineeUseCase(employeeRepository);
    this.deleteEmployeeFamilyUseCase = new DeleteEmployeeFamilyUseCase(employeeRepository);

    this.getEmployeeStatutoryUseCase = new GetEmployeeStatutoryUseCase(employeeRepository);
    this.createEmployeePayUseCase = new CreateEmployeePayUseCase(employeeRepository);
    this.updateEmployeePayUseCase = new UpdateEmployeePayUseCase(employeeRepository)
    this.getEmployeePayUseCase = new GetEmployeePayUseCase(employeeRepository);

    this.getLeaveInformationUseCase = new GetLeaveInformationUseCase(employeeRepository);
    this.getLeaveInformationByEmpIdUseCase = new GetLeaveInformationByEmpIdUseCase(employeeRepository);
    this.applyLeaveUsecase = new ApplyLeaveUseCase(employeeRepository);
    this.getAllEmployeeUseCase = new GetAllEmployeeUseCase(employeeRepository);
    this.createEmployeeExitFormalityStrategies = new CreateEmployeeExitFormalityStrategies(employeeRepository);
    this.updateEmployeeExitFormalityStrategies = new UpdateEmployeeExitFormalityStrategies(employeeRepository);
    this.getRequestedLeaveUseCase = new GetRequestedLeaveUseCase(employeeRepository);
    this.getRequestedLeaveByIdUseCase = new GetRequestedLeaveByIdUseCase(employeeRepository);
    this.approvedRequestedLeaveByIdUseCase = new ApprovedRequestedLeaveByIdUseCase(employeeRepository);
    this.importXlStrategies = new ImportXlStrategies(employeeRepository, organizationRepository);
    this.getEmployeeExitFormalityIdUseCase = new GetEmployeeExitFormalityIdUseCase(employeeRepository);
    this.getEmployeeBenefitsIdUseCase = new GetEmployeeBenefitsIdUseCase(employeeRepository);
    this.getEmployeeBenefitsAllowanceIdUseCase = new GetEmployeeBenefitsAllowanceIdUseCase(employeeRepository, allowanceRepository);
    this.importCreateEmployeeUseCase = new ImportCreateEmployeeUseCase(employeeRepository, authRepository);
    this.createEmployeeWeeklyHolidayUseCase = new CreateEmployeeWeeklyHolidayUseCase(employeeRepository);
    this.updateEmployeeWeeklyHolidayUseCase = new UpdateEmployeeWeeklyHolidayUseCase(employeeRepository);
    this.getAllEmployeeWeeklyHolidayUseCase = new GetAllEmployeeWeeklyHolidayUseCase(employeeRepository);
    this.getEmployeeWeeklyHolidayUseCase = new GetEmployeeWeeklyHolidayUseCase(employeeRepository);
    this.deleteAllEmployeeWeeklyHolidayUseCase = new DeleteAllEmployeeWeeklyHolidayUseCase(employeeRepository);
    this.deleteKycUseCase = new DeleteKycUseCase(employeeRepository);
    this.imporSalaryCSVUseCase = new ImporSalaryCSVUseCase(employeeRepository);
  }

  async createEmployee(employeeData, userData, file) {
    return this.createEmployeeUseCase.execute(employeeData, userData, file);
  }

  async getEmployee(orgId, empId) {
    return this.getEmployeeUseCase.execute(orgId, empId);
  }

  async getAllEmployee(orgId, page, pageLimit, search, orderByDirection, orderByColumn, status, filter) {
    return this.getAllEmployeeUseCase.execute(orgId, page, pageLimit, search, orderByDirection, orderByColumn, status, filter);
  }

  async updateEmployee(employeeData, id, userData, file) {
    return this.updateEmployeeUseCase.execute(employeeData, id, userData, file);
  }

  async createNominee(nomineeData, file, userData, empId) {
    return this.createNomineeUseCase.execute(nomineeData, file, userData, empId);
  }

  async createBenefit(benefitData, userData, empId, org_id) {
    return this.createBenefitUseCase.execute(benefitData, userData, empId, org_id);
  }

  async createFamily(familyData, file, userData, empId) {
    return this.createFamilyUseCase.execute(familyData, file, userData, empId);
  }

  async updateFamily(familyData, file, userData, empId, familyId) {
    return this.updateFamilyUseCase.execute(familyData, file, userData, empId, familyId);
  }

  async updateNominee(familyData, userData, empId, nomineeId, file) {
    console.log(file, "file==");

    return this.updateNomineeUseCase.execute(familyData, userData, empId, nomineeId, file);
  }

  async createStatutory(statutoryData, empId) {
    return this.createStatutoryUseCase.execute(statutoryData, empId);
  }

  async updateStatutory(statutoryData, empId, statutoryId) {
    return this.updateStatutoryUseCase.execute(statutoryData, empId, statutoryId);
  }

  async updateBenefit(benefitData, userData, empId, benefitId, org_id) {
    return this.updateBenefitUseCase.execute(benefitData, userData, empId, benefitId, org_id);
  }

  async getNominee(empId) {
    return this.getEmployeeNomineeUseCase.execute(empId);
  }
  async getFamily(empId) {
    return this.getEmployeeFamilyUseCase.execute(empId);
  }

  async getStatutory(empId) {
    return this.getEmployeeStatutoryUseCase.execute(empId);
  }

  async createPayKyc(kycAndPayData, empId) {
    return this.createEmployeePayUseCase.execute(kycAndPayData, empId);
  }

  async updatePayAndKyc(kycAndPayData, empId, id) {
    return this.updateEmployeePayUseCase.execute(kycAndPayData, empId, id);

  }
  async getPayAndKyc(empId) {
    return this.getEmployeePayUseCase.execute(empId);

  }

  async deleteNominee(empId, id) {
    return this.deleteEmployeeNomineeUseCase.execute(empId, id);
  }
  async deleteFamily(empId, id) {
    return this.deleteEmployeeFamilyUseCase.execute(empId, id);
  }

  async getLeaveInformation(userData, queryParams) {
    return this.getLeaveInformationUseCase.execute(userData, queryParams);
  }

  async getLeaveInformationByEmpId(empId, userData) {
    return this.getLeaveInformationByEmpIdUseCase.execute(empId, userData);
  }

  async applyLeave(empId, applyLeaveData, userData) {
    return this.applyLeaveUsecase.execute(empId, applyLeaveData, userData);

  }

  async getRequestedLeave(userData, queryParams) {
    return this.getRequestedLeaveUseCase.execute(userData, queryParams);
  }

  async getRequestedLeaveById(requestId, userData) {
    return this.getRequestedLeaveByIdUseCase.execute(requestId, userData);
  }

  async approvedRequestedLeaveById(requestId, requestedLeaveData, userData) {
    return this.approvedRequestedLeaveByIdUseCase.execute(requestId, requestedLeaveData, userData);
  }

  async createEmployeeExitFormality(empId, exitFormalityData, userData) {
    return this.createEmployeeExitFormalityStrategies.execute(exitFormalityData, userData, empId);
  }

  async updateEmployeeExitFormality(empId, exitFormalityData, userData, id) {
    return this.updateEmployeeExitFormalityStrategies.execute(exitFormalityData, userData, empId, id);
  }
  async importXl(file, orgId) {
    return this.importXlStrategies.execute(file, orgId);
  }

  async getEmployeeExitFormality(orgId, empId) {
    return this.getEmployeeExitFormalityIdUseCase.execute(orgId, empId);
  }
  async getEmployeeBenefits(orgId, empId) {
    return this.getEmployeeBenefitsIdUseCase.execute(orgId, empId);
  }
  async getEmployeeBenefitsAllowance(orgId, empId) {
    return this.getEmployeeBenefitsAllowanceIdUseCase.execute(orgId, empId);
  }

  async importCreate(employeeData, orgId) {
    return this.importCreateEmployeeUseCase.execute(employeeData, orgId);
  }

  async createEmployeeWeeklyHolidays(weekoffData, userData, empId) {
    return this.createEmployeeWeeklyHolidayUseCase.execute(weekoffData, userData, empId);
  }
  async updateEmployeeWeeklyHolidays(weekoffData, userData, weekId, empId) {
    return this.updateEmployeeWeeklyHolidayUseCase.execute(
      weekoffData,
      userData,
      weekId,
      empId
    );
  }

  async getEmployeeWeeklyHolidayById(empId, weekId, userData, weekoff) {
    return this.getEmployeeWeeklyHolidayUseCase.execute(empId, weekId, userData, weekoff);
  }

  async getEmployeeWeeklyHoliday(userData, empId, weekoff) {
    return this.getAllEmployeeWeeklyHolidayUseCase.execute(userData, empId, weekoff);
  }

  async deleteEmployeeWeeklyHolidayById(empId, weekId, userData) {
    return this.deleteAllEmployeeWeeklyHolidayUseCase.execute(empId, weekId, userData);
  }

  async deleteKyc(id){
    return this.deleteKycUseCase.execute(id);
  }

  async imporSalaryCSV(file, orgId) {
    return this.imporSalaryCSVUseCase.execute(file, orgId);
  }
}

module.exports = EmployeeService;
