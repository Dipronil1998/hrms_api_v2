const { NOT_FOUND } = require('../../../../shared/constants/status-codes.constant');
const EmployeeFactory = require('../factories/employee.factories');

class GetRequestedLeaveUseCase {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(userData, queryParams) {
    
    const requestedLeave = await this.employeeRepository.findAllEmployeeRequestedLeave(Number(userData?.org_id), queryParams);

    if (Array.isArray(requestedLeave) && requestedLeave.length === 0) {
      const error = new Error(`Requested Leave info not found!`);
      error.statusCode = NOT_FOUND;
      throw error;
    }
    
    const formObject = EmployeeFactory.leaveInfotoObject(requestedLeave);
    return formObject;
  }
}

module.exports = GetRequestedLeaveUseCase;