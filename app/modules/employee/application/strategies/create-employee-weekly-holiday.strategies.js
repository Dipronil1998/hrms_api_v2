const e = require('cors');
const User = require('../../../auth/entities/auth.entity');
const Employee = require('../../entities/employee.entity');
const { validateCreateWeeklyHolidaySchema } = require('../../schemas/weeklyHoliday.schema');
const EmployeeWeeklyFactory = require('../factories/weeklyHoliday.factories');
const { CONFLICT } = require('../../../../shared/constants/status-codes.constant');

class CreateEmployeeWeeklyHolidayUseCase {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(weekoffData, userData, empId) {
    let validatedData = validateCreateWeeklyHolidaySchema(weekoffData);
    validatedData.org_id = userData?.org_id;
    validatedData.employee_id = Number(empId);

    const checkDuplicateWeeklyHoliday = await this.employeeRepository.findDuplicateWeeklyHoliday(Number(validatedData.org_id), validatedData,validatedData.employee_id);
    if (checkDuplicateWeeklyHoliday) {
      const error = new Error(`This Weekly Leave already exist!`);
      error.statusCode = CONFLICT;
      throw error;
    }

    const checkDuplicateWeeklyHolidayInOrg = await this.employeeRepository.findAlreadyAddedHoliday(Number(validatedData.org_id));
    if (checkDuplicateWeeklyHolidayInOrg?.leave_staging || checkDuplicateWeeklyHolidayInOrg?.organizations?.weekly_holidays.length > 0) {
      const error = new Error(`This Weekly Leave already set for Organigation Label!`);
      error.statusCode = CONFLICT;
      throw error;
    }

    // create organization leave policy
    const savedOrganizationWeeklyHoliday = await this.employeeRepository.createEmployeeWeeklyHoliday(validatedData);

    const formObject = EmployeeWeeklyFactory.toObject(savedOrganizationWeeklyHoliday);
    return formObject;
  }
}

module.exports = CreateEmployeeWeeklyHolidayUseCase;
