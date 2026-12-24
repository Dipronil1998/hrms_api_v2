const { validateCreateWeeklyHolidaySchema } = require('../../schemas/weeklyHoliday.schema');
const EmployeeWeeklyFactory = require('../factories/weeklyHoliday.factories');
const { CONFLICT } = require('../../../../shared/constants/status-codes.constant');

class UpdateEmployeeWeeklyHolidayUseCase {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(weekoffData, userData, weekId, empId) {
    let validatedData = validateCreateWeeklyHolidaySchema(weekoffData);
    validatedData.org_id = userData?.org_id;
    validatedData.employee_id = Number(empId);

    const checkDuplicateWeeklyHoliday = await this.employeeRepository.findDuplicateWeeklyHoliday(Number(validatedData.org_id), validatedData, validatedData.employee_id, Number(weekId));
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

    // return
    // create organization leave policy
    const savedOrganizationWeeklyHoliday = await this.employeeRepository.updateEmployeeWeeklyHoliday(validatedData, Number(weekId));

    const formObject = EmployeeWeeklyFactory.toObject(savedOrganizationWeeklyHoliday);
    return formObject;
  }
}

module.exports = UpdateEmployeeWeeklyHolidayUseCase;
