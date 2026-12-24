const { validateCreateWeeklyHolidaySchema } = require('../../schemas/weeklyHoliday.schema');
const EmployeeWeeklyFactory = require('../factories/weeklyHoliday.factories');
const { NOT_FOUND } = require('../../../../shared/constants/status-codes.constant');

class GetAllEmployeeWeeklyHolidayUseCase {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(userData, empId, weekoff) {

    const orgWeeklydata = await this.employeeRepository.findEmployeeWeeklyHoliday(Number(userData?.org_id), Number(empId), weekoff);

    if (!orgWeeklydata) {
      const error = new Error(`Employee weekly holiday info not found!`);
      error.statusCode = NOT_FOUND;
      throw error;
    }

    const formObject = EmployeeWeeklyFactory.toObject(orgWeeklydata);

    return formObject;
  }
}

module.exports = GetAllEmployeeWeeklyHolidayUseCase;
