const EmployeeFactory = require('../factories/employee.factories');

class GetLeaveInformationUseCase {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(userData, queryParams) {
    const leaveInfo = await this.employeeRepository.findAllEmployeeLeaveInformation(Number(userData?.org_id), Number(new Date().getFullYear()), Number(userData?.user_id),queryParams);

    if (Array.isArray(leaveInfo) && leaveInfo.length === 0) {
      throw new Error('Employee Leave info not found');
    }
    
    const formObject = EmployeeFactory.leaveInfotoObject(leaveInfo);

    return formObject;
    
  }
}

module.exports = GetLeaveInformationUseCase;