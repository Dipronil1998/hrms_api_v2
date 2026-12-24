const EmployeeDTO = require('../factories/exitFormality.factories');

class GetEmployeeExitFormalityStrategies {
  constructor(employeeRepository, emailService) {
    this.employeeRepository = employeeRepository;
  }

  async execute(orgId, empId) {
    const employee = await this.employeeRepository.getExitFormalityById(orgId, empId);
    if (!employee) {
      throw new Error('Employee not found');
    }

    const formObject = EmployeeDTO.toObject(employee);
    return formObject;
  }
}

module.exports = GetEmployeeExitFormalityStrategies;
