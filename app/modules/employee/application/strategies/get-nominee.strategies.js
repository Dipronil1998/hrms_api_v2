
const NomineeFactory = require('../factories/nominee.factories');

class GetEmployeeNomineeStrategies {
  constructor(employeeRepository) {
    this.employeeRepository = employeeRepository;
  }

  async execute(empId) {
    const nominee = await this.employeeRepository.findByNomineeId(empId);
    if (!nominee) {
      throw new Error('Nominee not found');
    }
    

    const formObject = NomineeFactory.toArrayObject(nominee);
    return formObject;
  }
}

module.exports = GetEmployeeNomineeStrategies;
