const EmployeeBenefit = require('../factories/benefit.factories');

class GetEmployeeBenefits {
  constructor(employeeRepository, allowanceRepository) {
    this.employeeRepository = employeeRepository;
    this.allowanceRepository = allowanceRepository;
  }

  async execute(orgId, empId) {
    const employee = await this.employeeRepository.findByEmployeeId(empId, orgId);
    if (!employee) {
      throw new Error('Employee not found');
    }
    const orgAllowances = await this.allowanceRepository.findAllActiveAllowance(orgId, {})
    // console.log(orgAllowances,"orgallowances");
    const employeeStatutories = await this.employeeRepository.findByStatutoryId(empId);
    // console.log(employeeStatutories,"employeeStatutories==");


    const formObject = EmployeeBenefit.getAllowancesArrayObject(orgAllowances?.data, employeeStatutories);
    return formObject;
  }
}

module.exports = GetEmployeeBenefits;
