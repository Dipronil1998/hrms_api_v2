const EmployeeBenefit = require('../factories/benefit.factories');

class GetEmployeeBenefits {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(orgId, empId) {
    const employee = await this.employeeRepository.getEmployeeBenefitsById(empId, orgId);
    if (!employee) {
      throw new Error('Employee not found');
    }

    const formObject = EmployeeBenefit.getInObject(employee);
    return formObject;
  }
}

module.exports = GetEmployeeBenefits;
