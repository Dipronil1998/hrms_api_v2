const { NOT_FOUND } = require('../../../../shared/constants/status-codes.constant');
const EmployeeFactory = require('../factories/employee.factories');

class GetRequestedLeaveByIdUseCase {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(requestId, userData) {
    const requestedLeave = await this.employeeRepository.findEmployeeRequestedLeaveById(Number(requestId), Number(userData?.org_id));

    if (Array.isArray(requestedLeave) && requestedLeave.length === 0) {
      const error = new Error(`Requested Leave info not found!`);
      error.statusCode = NOT_FOUND;
      throw error;
    }

    const formatObject = EmployeeFactory.leaveInfotoObject(requestedLeave)
    return formatObject;
  }
}

module.exports = GetRequestedLeaveByIdUseCase;