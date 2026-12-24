const EmployeeWeeklyFactory = require('../factories/weeklyHoliday.factories');
const { NOT_FOUND } = require('../../../../shared/constants/status-codes.constant');

class GetEmployeeWeeklyHolidayUseCase {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(empId, weekId, userData, weekoff) {

    const employeeWeeklydata = await this.employeeRepository.findEmployeeWeeklyHolidayById(Number(userData?.org_id), Number(weekId), Number(empId), weekoff);

    if (!employeeWeeklydata) {
      const error = new Error(`Employee weekly holiday info not found!`);
      error.statusCode = NOT_FOUND;
      throw error;
    }

    const formObject = EmployeeWeeklyFactory.toObject(employeeWeeklydata);

    return formObject;
  }
}

module.exports = GetEmployeeWeeklyHolidayUseCase;
