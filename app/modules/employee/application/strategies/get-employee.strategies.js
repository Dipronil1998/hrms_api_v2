const EmployeeDTO = require('../factories/employee.factories');

class GetEmployeeStrategies {
  constructor(employeeRepository, emailService) {
    this.employeeRepository = employeeRepository;
    this.emailService = emailService;
  }

  async execute(orgId, empId) {
    const employee = await this.employeeRepository.findById(orgId, empId);
    if (!employee) {
      throw new Error('Employee not found');
    }
    // const employeeDTO = EmployeeDTO.fromEntity(employee);
    // if (employee.is_new_hire) {
    //   await this.emailService.sendWelcomeEmail(employee.email, employee.name);
    // }

    const formObject = EmployeeDTO.toObject(employee);
    return formObject;
  }
}

module.exports = GetEmployeeStrategies;
