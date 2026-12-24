const EmployeeWeeklyFactory = require('../factories/weeklyHoliday.factories');
const { NOT_FOUND } = require('../../../../shared/constants/status-codes.constant');

class DeleteAllEmployeeWeeklyHolidayUseCase {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(empId, weekId, userData) {
    console.log(empId, weekId, userData, "weekId,userData");

    const employeeWeeklydata = await this.employeeRepository.deleteEmployeeWeeklyHolidayById(Number(userData?.org_id), Number(weekId), Number(empId));

    if (employeeWeeklydata && employeeWeeklydata.count <= 0) {
      const error = new Error(`Employee weekly holiday info not found!`);
      error.statusCode = NOT_FOUND;
      throw error;
    }

    const formObject = EmployeeWeeklyFactory.toObject(employeeWeeklydata);

    return formObject;
  }
}

module.exports = DeleteAllEmployeeWeeklyHolidayUseCase;
